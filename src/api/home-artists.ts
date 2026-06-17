import { enrichArtistsWithImages } from "@/api/artist-image";
import { pickLargestLastFmImage, type LastFmImage } from "@/api/lastfm";
import { POPULAR_ARTISTS_MAX } from "@/types/home";
import type { Artist } from "@/types/search";

const LASTFM_API_BASE = "https://ws.audioscrobbler.com/2.0/";

interface LastFmTopArtist {
  name: string;
  mbid?: string;
  image?: LastFmImage[];
}

interface LastFmTopArtistsResponse {
  artists?: {
    artist?: LastFmTopArtist | LastFmTopArtist[];
  };
}

function getLastFmApiKey(): string {
  const key = process.env.LASTFM_API_KEY;
  if (!key) {
    throw new Error("LASTFM_API_KEY is not configured");
  }
  return key;
}

async function fetchTopArtists(limit: number): Promise<LastFmTopArtist[]> {
  const params = new URLSearchParams({
    method: "chart.gettopartists",
    api_key: getLastFmApiKey(),
    format: "json",
    limit: String(limit),
  });

  const res = await fetch(`${LASTFM_API_BASE}?${params.toString()}`, {
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) {
    throw new Error(`Last.fm API error: ${res.status}`);
  }

  const data = (await res.json()) as LastFmTopArtistsResponse;
  const raw = data.artists?.artist;
  if (!raw) return [];
  return Array.isArray(raw) ? raw : [raw];
}

function toArtistId(topArtist: LastFmTopArtist): string {
  if (topArtist.mbid?.trim()) {
    return topArtist.mbid.trim();
  }
  return `name-${encodeURIComponent(topArtist.name)}`;
}

export async function fetchPopularArtists(limit = POPULAR_ARTISTS_MAX): Promise<Artist[]> {
  const topArtists = await fetchTopArtists(limit);
  const artists: Artist[] = topArtists.slice(0, limit).map((topArtist) => {
    let imageUrl: string | undefined;
    try {
      imageUrl = pickLargestLastFmImage(topArtist.image ?? []);
    } catch {
      imageUrl = undefined;
    }

    return {
      mbid: toArtistId(topArtist),
      name: topArtist.name,
      imageUrl,
    };
  });

  return enrichArtistsWithImages(artists);
}
