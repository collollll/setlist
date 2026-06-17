import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvFile() {
  const envPath = join(process.cwd(), ".env");
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("//")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

function getSupabaseUrl() {
  const url =
    process.env.SUPABASE_URL ??
    process.env.PUBLIC_SUPABASE_URL ??
    process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error("SUPABASE_URL / PUBLIC_SUPABASE_URL 없음");
  return url.replace(/\/+$/, "").replace(/\/rest\/v1$/i, "");
}

function getServiceKey() {
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.PUBLIC_SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY 없음");
  return key;
}

loadEnvFile();

const supabase = createClient(getSupabaseUrl(), getServiceKey(), {
  auth: { persistSession: false, autoRefreshToken: false },
});

const tables = ["artists", "setlists", "setlist_songs", "api_cache"];

console.log("Supabase URL:", getSupabaseUrl());

for (const table of tables) {
  const { error, count } = await supabase.from(table).select("*", { head: true, count: "exact" });
  if (error) {
    console.log(`  ${table}: ERROR — ${error.message}`);
  } else {
    console.log(`  ${table}: OK (rows: ${count ?? "?"})`);
  }
}
