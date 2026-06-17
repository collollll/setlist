import { MemoryCache } from "@/lib/cache/memory-cache";
import { stripArtistDisambiguation } from "@/lib/artist-name";

const SPOTIFY_TOKEN_URL = "https://accounts.spotify.com/api/token";
const SPOTIFY_API_BASE = "https://api.spotify.com/v1";

const tokenCache = new MemoryCache<{ token: string; expiresAt: number }>();
const spotifyImageCache = new MemoryCache<string | undefined>();
const spotifyArtistIdCache = new MemoryCache<string | undefined>();

interface SpotifyTokenResponse {
  access_token: string;
  expires_in: number;
}

interface SpotifySearchArtist {
  id: string;
  name: string;
}

interface SpotifySearchResponse {
  artists?: {
    items?: SpotifySearchArtist[];
  };
}

interface SpotifyArtistResponse {
  images?: Array<{ url: string }>;
}

function getSpotifyCredentials(): { clientId: string; clientSecret: string } | null {
  const clientId = process.env.SPOTIFY_CLIENT_ID ?? process.env.SPOTIFY_API_KEY;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET ?? process.env.SPOTIFY_API_SECRET;

  if (!clientId || !clientSecret) {
    return null;
  }

  return { clientId, clientSecret };
}

async function getAccessToken(): Promise<string | undefined> {
  const credentials = getSpotifyCredentials();
  if (!credentials) return undefined;

  const cacheKey = credentials.clientId;
  const cached = tokenCache.get(cacheKey);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.token;
  }

  const basicAuth = Buffer.from(`${credentials.clientId}:${credentials.clientSecret}`).toString(
    "base64",
  );

  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basicAuth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  if (!res.ok) return undefined;

  const data = (await res.json()) as SpotifyTokenResponse;
  tokenCache.set(cacheKey, {
    token: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000 - 60_000,
  });

  return data.access_token;
}

async function searchSpotifyArtistId(artistName: string): Promise<string | undefined> {
  const cacheKey = stripArtistDisambiguation(artistName).toLowerCase();
  if (spotifyArtistIdCache.has(cacheKey)) {
    return spotifyArtistIdCache.get(cacheKey);
  }

  const token = await getAccessToken();
  if (!token) {
    spotifyArtistIdCache.set(cacheKey, undefined);
    return undefined;
  }

  const params = new URLSearchParams({
    q: stripArtistDisambiguation(artistName),
    type: "artist",
    limit: "1",
  });

  const res = await fetch(`${SPOTIFY_API_BASE}/search?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    spotifyArtistIdCache.set(cacheKey, undefined);
    return undefined;
  }

  let data: SpotifySearchResponse;
  try {
    data = (await res.json()) as SpotifySearchResponse;
  } catch {
    spotifyArtistIdCache.set(cacheKey, undefined);
    return undefined;
  }

  const artistId = data.artists?.items?.[0]?.id;
  spotifyArtistIdCache.set(cacheKey, artistId);
  return artistId;
}

export async function fetchArtistImageFromSpotify(
  artistName: string,
): Promise<string | undefined> {
  const cacheKey = stripArtistDisambiguation(artistName).toLowerCase();
  if (spotifyImageCache.has(cacheKey)) {
    return spotifyImageCache.get(cacheKey);
  }

  const artistId = await searchSpotifyArtistId(artistName);
  if (!artistId) {
    spotifyImageCache.set(cacheKey, undefined);
    return undefined;
  }

  const token = await getAccessToken();
  if (!token) {
    spotifyImageCache.set(cacheKey, undefined);
    return undefined;
  }

  const res = await fetch(`${SPOTIFY_API_BASE}/artists/${artistId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    spotifyImageCache.set(cacheKey, undefined);
    return undefined;
  }

  let data: SpotifyArtistResponse;
  try {
    data = (await res.json()) as SpotifyArtistResponse;
  } catch {
    spotifyImageCache.set(cacheKey, undefined);
    return undefined;
  }

  const imageUrl = data.images?.[0]?.url;
  spotifyImageCache.set(cacheKey, imageUrl);
  return imageUrl;
}

export function clearSpotifyCacheForTests(): void {
  tokenCache.clear();
  spotifyImageCache.clear();
  spotifyArtistIdCache.clear();
}
