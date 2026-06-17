import { readFileSync } from "node:fs";
import { join } from "node:path";

const envPath = join(process.cwd(), ".env");
for (const line of readFileSync(envPath, "utf8").split("\n")) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;
  const eq = trimmed.indexOf("=");
  if (eq === -1) continue;
  process.env[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
}

const clientId = process.env.SPOTIFY_CLIENT_ID ?? process.env.SPOTIFY_API_KEY;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET ?? process.env.SPOTIFY_API_SECRET;

async function testSpotifyToken() {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  const body = await res.json();
  console.log("Spotify token:", res.status, body.error ? body.error : "OK");
  return body.access_token;
}

async function testSpotifySearch(token, name) {
  const params = new URLSearchParams({ q: name, type: "artist", limit: "1" });
  const res = await fetch(`https://api.spotify.com/v1/search?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const body = await res.json();
  const artist = body.artists?.items?.[0];
  console.log(`Spotify search "${name}":`, res.status, artist?.name ?? "no match", artist?.id ?? "");
  if (artist?.id) {
    const detail = await fetch(`https://api.spotify.com/v1/artists/${artist.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const d = await detail.json();
    console.log("  image:", d.images?.[0]?.url ? "YES" : "NO");
  }
}

async function testSetlistSearch(name) {
  const key = process.env.SETLIST_API_KEY;
  const params = new URLSearchParams({ artistName: name, sort: "relevance", p: "1" });
  const res = await fetch(`https://api.setlist.fm/rest/1.0/search/artists?${params}`, {
    headers: { "x-api-key": key, Accept: "application/json" },
  });
  const body = await res.json();
  const artists = body.artist ?? [];
  console.log(`setlist.fm artists "${name}":`, res.status, `count=${artists.length}`);
  for (const a of artists.slice(0, 3)) {
    console.log(`  - ${a.name} (mbid=${a.mbid ?? "none"})`);
  }
}

async function testLastfm(name) {
  const params = new URLSearchParams({
    method: "artist.getinfo",
    artist: name,
    api_key: process.env.LASTFM_API_KEY,
    format: "json",
  });
  const res = await fetch(`https://ws.audioscrobbler.com/2.0/?${params}`);
  const body = await res.json();
  const images = body.artist?.image ?? [];
  const mega = images.find((i) => i.size === "mega")?.["#text"];
  console.log(`Last.fm "${name}":`, res.status, mega ? (mega.includes("2a96cbd8") ? "default placeholder" : "real image") : "no image");
}

const koreanQuery = process.argv[2] ?? "콜드플레이";
console.log("=== Diagnose:", koreanQuery, "===\n");
await testSetlistSearch(koreanQuery);
const token = await testSpotifyToken();
if (token) {
  await testSpotifySearch(token, koreanQuery);
  await testSpotifySearch(token, "Coldplay");
}
await testLastfm(koreanQuery);
await testLastfm("Coldplay");
