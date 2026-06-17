import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function loadDotEnv(): void {
  const envPath = join(process.cwd(), ".env");
  if (!existsSync(envPath)) return;

  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

export function getSpotifyEnvCredentials(): { clientId: string; clientSecret: string } | null {
  const clientId = process.env.SPOTIFY_CLIENT_ID ?? process.env.SPOTIFY_API_KEY;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET ?? process.env.SPOTIFY_API_SECRET;
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}
