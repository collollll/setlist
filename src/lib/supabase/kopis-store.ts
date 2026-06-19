import { getSupabaseAdmin } from "@/lib/supabase/server";
import { normalizeSearchKey } from "@/lib/search/query-normalize";
import type { KopisConcert } from "@/types/artist";

const KOPIS_CACHE_TIMEOUT_MS = 1_500;
const KOPIS_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

interface KopisCachePayload {
  concerts: KopisConcert[];
  fetched_at: number;
}

function cacheKey(artistName: string): string {
  return `kopis:v2:${normalizeSearchKey(artistName)}`;
}

async function withTimeout<T>(promise: PromiseLike<T>, timeoutMs: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("kopis cache timeout")), timeoutMs);
  });
  try {
    return await Promise.race([Promise.resolve(promise), timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function getKopisConcertsFromDb(artistName: string): Promise<KopisConcert[] | null> {
  const supabase = getSupabaseAdmin();
  try {
    const result = await withTimeout(
      supabase.from("api_cache").select("json_body,fetched_at").eq("cache_key", cacheKey(artistName)).maybeSingle(),
      KOPIS_CACHE_TIMEOUT_MS,
    );
    if (result.error || !result.data?.json_body) return null;

    const payload = JSON.parse(result.data.json_body) as KopisCachePayload;
    const age = Date.now() - (payload.fetched_at ?? 0);
    if (age > KOPIS_CACHE_TTL_MS) return null;
    return payload.concerts ?? [];
  } catch {
    return null;
  }
}

export async function saveKopisConcertsToDb(artistName: string, concerts: KopisConcert[]): Promise<void> {
  const supabase = getSupabaseAdmin();
  const payload: KopisCachePayload = { concerts, fetched_at: Date.now() };
  try {
    await withTimeout(
      supabase.from("api_cache").upsert(
        {
          cache_key: cacheKey(artistName),
          source: "kopis",
          json_body: JSON.stringify(payload),
          fetched_at: Date.now(),
          expires_at: Date.now() + KOPIS_CACHE_TTL_MS,
        },
        { onConflict: "cache_key" },
      ),
      KOPIS_CACHE_TIMEOUT_MS,
    );
  } catch {
    // KOPIS 캐시 저장 실패는 응답을 막지 않음
  }
}
