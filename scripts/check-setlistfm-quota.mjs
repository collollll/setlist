/**
 * setlist.fm API quota / rate-limit diagnostic.
 * Prints status + rate-limit headers only (never prints API key).
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadApiKey() {
  const envPath = resolve(process.cwd(), ".env");
  const env = readFileSync(envPath, "utf8");
  const match = env.match(/^SETLIST_API_KEY=(.+)$/m);
  if (!match?.[1]) {
    throw new Error("SETLIST_API_KEY not found in .env");
  }
  return match[1].trim();
}

function pickHeaders(headers) {
  const interesting = [
    "retry-after",
    "x-ratelimit-limit",
    "x-ratelimit-remaining",
    "x-ratelimit-reset",
    "x-apiquota-remaining",
    "x-apiquota-reset",
    "x-quota-remaining",
    "x-quota-limit",
    "x-quota-reset",
  ];
  const out = {};
  for (const name of interesting) {
    const value = headers.get(name);
    if (value !== null) out[name] = value;
  }
  for (const [key, value] of headers.entries()) {
    if (/quota|rate|limit|retry/i.test(key) && !(key in out)) {
      out[key] = value;
    }
  }
  return out;
}

async function probe(label, path) {
  const apiKey = loadApiKey();
  const url = `https://api.setlist.fm/rest/1.0${path}`;
  const res = await fetch(url, {
    headers: {
      "x-api-key": apiKey,
      Accept: "application/json",
    },
  });

  let body = null;
  try {
    body = await res.json();
  } catch {
    body = await res.text().catch(() => null);
  }

  console.log(`\n=== ${label} ===`);
  console.log("url:", url);
  console.log("status:", res.status, res.statusText);
  console.log("rate headers:", JSON.stringify(pickHeaders(res.headers), null, 2));
  if (body && typeof body === "object") {
    console.log("body keys:", Object.keys(body).join(", ") || "(empty object)");
    if (body.message) console.log("body.message:", body.message);
    if (body.status) console.log("body.status:", body.status);
    if (body.code) console.log("body.code:", body.code);
    if (Array.isArray(body.setlist)) console.log("setlist count:", body.setlist.length);
    if (Array.isArray(body.artist)) console.log("artist count:", body.artist.length);
  } else if (body) {
    console.log("body:", String(body).slice(0, 300));
  }
}

await probe("recent setlists (home)", "/search/setlists?year=2025&p=1");
await probe("artist search", "/search/artists?artistName=Radiohead&sort=relevance&p=1");
