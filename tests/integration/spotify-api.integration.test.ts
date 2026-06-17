import { describe, expect, it } from "vitest";
import { getSpotifyEnvCredentials, loadDotEnv } from "../helpers/load-dotenv";

loadDotEnv();

const credentials = getSpotifyEnvCredentials();
const SPOTIFY_TOKEN_URL = "https://accounts.spotify.com/api/token";
const SPOTIFY_API_BASE = "https://api.spotify.com/v1";

interface SpotifySearchArtistItem {
  id: string;
  name: string;
  images?: Array<{ url: string }>;
}

interface SpotifySearchResponse {
  artists?: {
    items?: SpotifySearchArtistItem[];
  };
}

async function issueClientCredentialsToken(): Promise<string> {
  if (!credentials) {
    throw new Error("Spotify credentials are not configured");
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

  const body = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  };

  expect(res.status).toBe(200);
  expect(body.access_token).toBeTruthy();
  expect(body.expires_in).toBeGreaterThan(0);

  return body.access_token!;
}

describe.skipIf(!credentials)("Spotify API — Client Credentials (integration)", () => {
  it("Client Credentials Flow로 액세스 토큰을 발급받는다", async () => {
    const token = await issueClientCredentialsToken();
    expect(token.length).toBeGreaterThan(10);
  });

  it("검색 API 403 시 원인 메시지를 기록한다 (Premium 구독 필요)", async () => {
    const token = await issueClientCredentialsToken();
    const params = new URLSearchParams({ q: "Coldplay", type: "artist", limit: "1" });
    const res = await fetch(`${SPOTIFY_API_BASE}/search?${params.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const rawBody = await res.text();

    if (res.status === 200) {
      const body = JSON.parse(rawBody) as SpotifySearchResponse;
      expect(body.artists?.items?.[0]?.images?.[0]?.url).toMatch(/^https:\/\//);
      return;
    }

    expect([403, 429]).toContain(res.status);
    expect(rawBody).toMatch(/premium|subscription|rate limit/i);
  });
});
