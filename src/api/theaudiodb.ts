import { MemoryCache } from "@/lib/cache/memory-cache";
import { stripArtistDisambiguation } from "@/lib/artist-name";

const TADB_API_BASE = "https://www.theaudiodb.com/api/v1/json";

const profileCache = new MemoryCache<TadbArtistProfile | undefined>();

export interface TadbArtistProfile {
  idArtist?: string;
  strArtist?: string;
  strArtistThumb?: string;
  strArtistFanart?: string;
  strArtistLogo?: string;
  strGenre?: string;
  strBiography?: string;
  strMusicBrainzID?: string;
}

interface TadbArtistResponse {
  artists?: TadbArtistProfile[] | null;
}

function getApiKey(): string {
  return process.env.THEAUDIODB_API_KEY ?? "123";
}

function isUuidMbid(mbid: string): boolean {
  return /^[0-9a-f-]{36}$/i.test(mbid);
}

function pickImageUrl(profile: TadbArtistProfile): string | undefined {
  return profile.strArtistThumb?.trim() || profile.strArtistFanart?.trim() || undefined;
}

async function fetchTadbJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${TADB_API_BASE}/${getApiKey()}/${path}`);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchArtistImageFromTheAudioDb(
  artistName: string,
  mbid?: string,
  options?: { allowNameFallback?: boolean },
): Promise<string | undefined> {
  const profile = await fetchArtistProfileFromTheAudioDb(artistName, mbid, options);
  return profile?.imageUrl;
}

export async function fetchArtistProfileFromTheAudioDb(
  artistName: string,
  mbid?: string,
  options?: { allowNameFallback?: boolean },
): Promise<{ imageUrl?: string; genres: string[]; bio?: string } | undefined> {
  const cacheKey = `${mbid ?? ""}:${stripArtistDisambiguation(artistName).toLowerCase()}`;
  if (profileCache.has(cacheKey)) {
    const cached = profileCache.get(cacheKey);
    if (!cached) return undefined;
    return {
      imageUrl: pickImageUrl(cached),
      genres: cached.strGenre ? [cached.strGenre] : [],
      bio: cached.strBiography,
    };
  }

  let artist: TadbArtistProfile | undefined;

  if (mbid && isUuidMbid(mbid)) {
    const byMb = await fetchTadbJson<TadbArtistResponse>(`artist-mb.php?i=${mbid}`);
    artist = byMb?.artists?.[0] ?? undefined;
  }

  const allowNameFallback = options?.allowNameFallback ?? true;
  if (!artist && allowNameFallback) {
    const searchName = stripArtistDisambiguation(artistName);
    const byName = await fetchTadbJson<TadbArtistResponse>(
      `search.php?s=${encodeURIComponent(searchName)}`,
    );
    artist = byName?.artists?.[0] ?? undefined;
  }

  if (!artist) {
    profileCache.set(cacheKey, undefined);
    return undefined;
  }

  profileCache.set(cacheKey, artist);
  return {
    imageUrl: pickImageUrl(artist),
    genres: artist.strGenre ? [artist.strGenre] : [],
    bio: artist.strBiography,
  };
}

export function clearTheAudioDbCacheForTests(): void {
  profileCache.clear();
}
