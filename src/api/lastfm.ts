import { MemoryCache } from "@/lib/cache/memory-cache";
import { stripArtistDisambiguation } from "@/lib/artist-name";
import { normalizeAlbumName } from "@/lib/setlist/album-normalize";

const LASTFM_API_BASE = "https://ws.audioscrobbler.com/2.0/";
const LASTFM_DEFAULT_IMAGE_ID = "2a96cbd8b46e442fc41c2b86b821562f";

const lastfmImageCache = new MemoryCache<string | undefined>();
const trackAlbumCache = new MemoryCache<string | undefined>();

interface LastFmTrackInfoResponse {
  track?: {
    album?: {
      title?: string;
    };
  };
}

export interface LastFmImage {
  "#text": string;
  size: string;
}

interface LastFmArtistInfoResponse {
  artist?: {
    image?: LastFmImage[];
    name?: string;
    stats?: {
      listeners?: string;
      playcount?: string;
    };
    bio?: { summary?: string };
    tags?: {
      tag?: Array<{ name: string }> | { name: string };
    };
  };
}

export interface LastFmArtistProfile {
  imageUrl?: string;
  genres: string[];
  bio?: string;
}

export interface LastFmArtistPopularity {
  listeners: number;
  playcount: number;
}

const artistProfileCache = new MemoryCache<LastFmArtistProfile | undefined>();
const artistPopularityCache = new MemoryCache<LastFmArtistPopularity | undefined>();

const IMAGE_SIZE_PRIORITY = ["mega", "extralarge", "large", "medium"];

export function isUsableLastFmImage(url?: string): boolean {
  if (!url?.trim()) return false;
  return !url.includes(LASTFM_DEFAULT_IMAGE_ID);
}

export function normalizeImageUrl(url: string): string {
  return url.replace(/^http:\/\//i, "https://");
}

export function pickLargestLastFmImage(images: LastFmImage[]): string | undefined {
  for (const size of IMAGE_SIZE_PRIORITY) {
    const image = images.find((item) => item.size === size);
    const url = image?.["#text"]?.trim();
    if (url && isUsableLastFmImage(url)) {
      return normalizeImageUrl(url);
    }
  }

  const fallback = images.find((item) => isUsableLastFmImage(item["#text"]?.trim()));
  return fallback?.["#text"]?.trim()
    ? normalizeImageUrl(fallback["#text"].trim())
    : undefined;
}

export async function fetchArtistProfileFromLastfm(
  artistName: string,
): Promise<LastFmArtistProfile | undefined> {
  const cacheKey = stripArtistDisambiguation(artistName).toLowerCase();
  if (artistProfileCache.has(cacheKey)) {
    return artistProfileCache.get(cacheKey);
  }

  const apiKey = process.env.LASTFM_API_KEY;
  if (!apiKey) {
    artistProfileCache.set(cacheKey, undefined);
    return undefined;
  }

  const params = new URLSearchParams({
    method: "artist.getinfo",
    artist: stripArtistDisambiguation(artistName),
    api_key: apiKey,
    format: "json",
  });

  try {
    const res = await fetch(`${LASTFM_API_BASE}?${params.toString()}`);
    if (!res.ok) {
      artistProfileCache.set(cacheKey, undefined);
      return undefined;
    }

    const data = (await res.json()) as LastFmArtistInfoResponse;
    const tags = data.artist?.tags?.tag;
    const tagList = Array.isArray(tags) ? tags : tags ? [tags] : [];

    const profile: LastFmArtistProfile = {
      imageUrl: pickLargestLastFmImage(data.artist?.image ?? []),
      genres: tagList.map((tag) => tag.name).filter(Boolean).slice(0, 5),
      bio: data.artist?.bio?.summary?.replace(/<a href=".*">Read more on Last\.fm<\/a>/, "").trim(),
    };

    artistProfileCache.set(cacheKey, profile);
    return profile;
  } catch {
    artistProfileCache.set(cacheKey, undefined);
    return undefined;
  }
}

export async function fetchArtistImageFromLastfm(
  artistName: string,
): Promise<string | undefined> {
  const profile = await fetchArtistProfileFromLastfm(artistName);
  return profile?.imageUrl;
}

export function clearLastfmImageCacheForTests(): void {
  lastfmImageCache.clear();
  artistProfileCache.clear();
  artistPopularityCache.clear();
  trackAlbumCache.clear();
}

function parseLastFmCount(value?: string): number {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

export async function fetchArtistPopularityFromLastfm(
  artistName: string,
): Promise<LastFmArtistPopularity | undefined> {
  const cacheKey = stripArtistDisambiguation(artistName).toLowerCase();
  if (artistPopularityCache.has(cacheKey)) {
    return artistPopularityCache.get(cacheKey);
  }

  const apiKey = process.env.LASTFM_API_KEY;
  if (!apiKey) {
    artistPopularityCache.set(cacheKey, undefined);
    return undefined;
  }

  const params = new URLSearchParams({
    method: "artist.getinfo",
    artist: stripArtistDisambiguation(artistName),
    api_key: apiKey,
    format: "json",
  });

  try {
    const res = await fetch(`${LASTFM_API_BASE}?${params.toString()}`);
    if (!res.ok) {
      artistPopularityCache.set(cacheKey, undefined);
      return undefined;
    }

    const data = (await res.json()) as LastFmArtistInfoResponse;
    const popularity: LastFmArtistPopularity = {
      listeners: parseLastFmCount(data.artist?.stats?.listeners),
      playcount: parseLastFmCount(data.artist?.stats?.playcount),
    };
    artistPopularityCache.set(cacheKey, popularity);
    return popularity;
  } catch {
    artistPopularityCache.set(cacheKey, undefined);
    return undefined;
  }
}

export async function fetchTrackAlbumFromLastfm(
  artistName: string,
  trackName: string,
): Promise<string | undefined> {
  const normalizedTrack = trackName.trim();
  if (!normalizedTrack) return undefined;

  const cacheKey = `${stripArtistDisambiguation(artistName).toLowerCase()}::${normalizedTrack.toLowerCase()}`;
  if (trackAlbumCache.has(cacheKey)) {
    return trackAlbumCache.get(cacheKey);
  }

  const apiKey = process.env.LASTFM_API_KEY;
  if (!apiKey) {
    trackAlbumCache.set(cacheKey, undefined);
    return undefined;
  }

  const params = new URLSearchParams({
    method: "track.getInfo",
    artist: stripArtistDisambiguation(artistName),
    track: normalizedTrack,
    api_key: apiKey,
    format: "json",
  });

  try {
    const res = await fetch(`${LASTFM_API_BASE}?${params.toString()}`);
    if (!res.ok) {
      trackAlbumCache.set(cacheKey, undefined);
      return undefined;
    }

    const data = (await res.json()) as LastFmTrackInfoResponse;
    const album = data.track?.album?.title?.trim();
    const normalized = album ? normalizeAlbumName(album) : undefined;
    trackAlbumCache.set(cacheKey, normalized || undefined);
    return normalized || undefined;
  } catch {
    trackAlbumCache.set(cacheKey, undefined);
    return undefined;
  }
}
