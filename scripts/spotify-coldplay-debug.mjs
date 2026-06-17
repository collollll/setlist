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
const artistName = process.argv[2] ?? "Coldplay";

console.log("=== Spotify Coldplay Debug ===\n");
console.log("Artist:", artistName);
console.log("Client ID configured:", Boolean(clientId));
console.log("Client Secret configured:", Boolean(clientSecret));
console.log("");

async function issueToken() {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  const raw = await res.text();
  console.log("[1] POST /api/token");
  console.log("  status:", res.status);
  console.log("  content-type:", res.headers.get("content-type"));
  try {
    const parsed = JSON.parse(raw);
    console.log("  body:", JSON.stringify({
      ...parsed,
      access_token: parsed.access_token ? `${parsed.access_token.slice(0, 8)}...` : undefined,
    }));
  } catch {
    console.log("  body:", raw);
  }
  console.log("");

  let token;
  try {
    token = JSON.parse(raw).access_token;
  } catch {
    return null;
  }
  return token;
}

async function searchArtist(token) {
  const params = new URLSearchParams({ q: artistName, type: "artist", limit: "1" });
  const url = `https://api.spotify.com/v1/search?${params}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const raw = await res.text();
  console.log("[2] GET /v1/search?q={artist}&type=artist");
  console.log("  url:", url);
  console.log("  status:", res.status);
  console.log("  content-type:", res.headers.get("content-type"));
  console.log("  body:", raw);
  console.log("");

  try {
    const body = JSON.parse(raw);
    const item = body.artists?.items?.[0];
    console.log("[2] parsed");
    console.log("  artist name:", item?.name ?? "(none)");
    console.log("  artist id:", item?.id ?? "(none)");
    console.log("  items[0].images[0].url:", item?.images?.[0]?.url ?? "(none)");
    console.log("");
    return item?.id ?? null;
  } catch {
    return null;
  }
}

async function fetchArtistDetail(token, artistId) {
  const url = `https://api.spotify.com/v1/artists/${artistId}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const raw = await res.text();
  console.log("[3] GET /v1/artists/{id}  (current app code path)");
  console.log("  url:", url);
  console.log("  status:", res.status);
  console.log("  content-type:", res.headers.get("content-type"));
  console.log("  body:", raw);
  console.log("");

  try {
    const body = JSON.parse(raw);
    console.log("[3] parsed images[0].url:", body.images?.[0]?.url ?? "(none)");
  } catch {
    console.log("[3] parsed: (not JSON)");
  }
}

const token = await issueToken();
if (!token) {
  console.log("Token issue failed. Stopping.");
  process.exit(1);
}

const artistId = await searchArtist(token);
if (artistId) {
  await fetchArtistDetail(token, artistId);
}
