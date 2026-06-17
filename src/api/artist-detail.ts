import { resolveArtistImageUrl } from "@/api/artist-image";
import { fetchArtistProfileFromLastfm } from "@/api/lastfm";
import { mapArtist, searchArtists, setlistFetch } from "@/api/setlist";
import { fetchActivePeriodFromSetlistFm } from "@/lib/artist/active-period";
import { stripArtistDisambiguation } from "@/lib/artist-name";
import type { ArtistDetail } from "@/types/artist";
import type { SetlistFmArtist } from "@/types/setlistfm";

type SetlistFmArtistResponse = SetlistFmArtist & { artist?: SetlistFmArtist };

function isUuidMbid(mbid: string): boolean {
  return /^[0-9a-f-]{36}$/i.test(mbid);
}

export function parseSetlistFmArtistResponse(data: SetlistFmArtistResponse): SetlistFmArtist | null {
  if (data.artist?.name) return data.artist;
  if (data.name) return data;
  return null;
}

async function fetchSetlistFmArtist(mbid: string): Promise<SetlistFmArtist | null> {
  if (!isUuidMbid(mbid)) return null;

  try {
    const data = await setlistFetch<SetlistFmArtistResponse>(`/artist/${mbid}`);
    return parseSetlistFmArtistResponse(data);
  } catch {
    return null;
  }
}

async function findArtistByName(name: string): Promise<{ mbid: string; name: string } | null> {
  const artists = await searchArtists(name);
  return artists[0] ?? null;
}

async function resolveArtistFromMbid(
  mbid: string,
  nameHint?: string,
): Promise<{ mbid: string; name: string } | null> {
  const decoded = decodeURIComponent(mbid);

  const fromApi = await fetchSetlistFmArtist(decoded);
  if (fromApi) {
    return mapArtist(fromApi);
  }

  if (nameHint?.trim()) {
    const byName = await findArtistByName(nameHint.trim());
    if (byName) return byName;
  }

  if (decoded.startsWith("name-")) {
    const name = decodeURIComponent(decoded.slice(5));
    return findArtistByName(name);
  }

  return null;
}

export async function fetchArtistDetail(
  mbid: string,
  nameHint?: string,
): Promise<ArtistDetail | null> {
  const artist = await resolveArtistFromMbid(mbid, nameHint);
  if (!artist) return null;

  const [lastfm, imageUrl, activePeriod] = await Promise.all([
    fetchArtistProfileFromLastfm(artist.name),
    resolveArtistImageUrl(artist),
    isUuidMbid(artist.mbid) ? fetchActivePeriodFromSetlistFm(artist.mbid) : undefined,
  ]);

  return {
    mbid: artist.mbid,
    name: stripArtistDisambiguation(artist.name),
    imageUrl,
    genres: lastfm?.genres ?? [],
    bio: lastfm?.bio,
    activePeriod,
  };
}
