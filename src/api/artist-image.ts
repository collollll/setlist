import { fetchArtistImageFromFanartTv } from "@/api/fanarttv";
import { fetchArtistImageFromLastfm } from "@/api/lastfm";
import { fetchArtistImageFromTheAudioDb } from "@/api/theaudiodb";
import { MemoryCache } from "@/lib/cache/memory-cache";
import { stripArtistDisambiguation } from "@/lib/artist-name";
import { getArtistImageFromDb, upsertArtistImageInDb } from "@/lib/supabase/setlist-store";
import type { Artist } from "@/types/search";

const artistImageCache = new MemoryCache<string | undefined>();
const IMAGE_ENRICH_CONCURRENCY = 8;

function isUuidMbid(mbid: string): boolean {
  return /^[0-9a-f-]{36}$/i.test(mbid);
}

function getArtistCacheKey(artist: Artist): string {
  const name = stripArtistDisambiguation(artist.name).toLowerCase();
  return `${artist.mbid}:${name}`;
}

async function fetchExternalArtistImage(artist: Artist): Promise<string | undefined> {
  const hasUuidMbid = isUuidMbid(artist.mbid);

  try {
    const tadbImage = await fetchArtistImageFromTheAudioDb(artist.name, hasUuidMbid ? artist.mbid : undefined, {
      // MBID가 없는 아티스트도 이름 기반으로 이미지를 시도한다.
      allowNameFallback: true,
    });
    if (tadbImage) return tadbImage;

    // Last.fm 이름 기반 이미지는 MBID 없는 케이스를 보완한다.
    const lastfmImage = await fetchArtistImageFromLastfm(artist.name);
    if (lastfmImage) return lastfmImage;

    // Fanart.tv는 MBID 기반 매칭만 신뢰 가능.
    if (hasUuidMbid) {
      return await fetchArtistImageFromFanartTv(artist.mbid);
    }

    return undefined;
  } catch {
    return undefined;
  }
}

function scheduleArtistImageRefresh(artist: Artist, currentDbImage?: string): void {
  void (async () => {
    try {
      const nextImage = await fetchExternalArtistImage(artist);
      if (!nextImage || nextImage === currentDbImage) return;
      await upsertArtistImageInDb(artist.mbid, artist.name, nextImage);
      artistImageCache.set(getArtistCacheKey(artist), nextImage);
    } catch {
      // 백그라운드 갱신 실패는 무시
    }
  })();
}

/** TheAudioDB 우선 → 없을 때만 Fanart.tv (mbid). DB 이미지가 있으면 즉시 반환. */
export async function resolveArtistImageUrl(artist: Artist): Promise<string | undefined> {
  const cacheKey = getArtistCacheKey(artist);
  if (artistImageCache.has(cacheKey)) {
    return artistImageCache.get(cacheKey);
  }

  let dbImage: string | undefined;
  try {
    dbImage = await getArtistImageFromDb(artist.mbid);
  } catch {
    dbImage = undefined;
  }

  if (dbImage) {
    artistImageCache.set(cacheKey, dbImage);
    scheduleArtistImageRefresh(artist, dbImage);
    return dbImage;
  }

  const nextImage = await fetchExternalArtistImage(artist);
  if (nextImage) {
    try {
      await upsertArtistImageInDb(artist.mbid, artist.name, nextImage);
    } catch {
      // DB 저장 실패 시에도 이미지 응답은 계속 제공
    }
    artistImageCache.set(cacheKey, nextImage);
    return nextImage;
  }

  artistImageCache.set(cacheKey, undefined);
  return undefined;
}

async function enrichArtistAtIndex(artists: Artist[], index: number): Promise<Artist> {
  const artist = artists[index];
  if (artist.imageUrl) return artist;

  try {
    const imageUrl = await resolveArtistImageUrl(artist);
    return imageUrl ? { ...artist, imageUrl } : artist;
  } catch {
    return artist;
  }
}

export async function enrichArtistsWithImages(artists: Artist[]): Promise<Artist[]> {
  if (artists.length === 0) return [];

  const results = new Array<Artist>(artists.length);
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (nextIndex < artists.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await enrichArtistAtIndex(artists, index);
    }
  }

  const workerCount = Math.min(IMAGE_ENRICH_CONCURRENCY, artists.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  return results;
}

export function clearArtistImageCacheForTests(): void {
  artistImageCache.clear();
}
