import { getSupabaseAdmin } from "@/lib/supabase/server";
import { expandSearchKeywords, normalizeSearchKey } from "@/lib/search/query-normalize";
import { koreanAliasesForArtistName, resolveLatinSearchName } from "@/lib/search/cross-script";
import type { Artist } from "@/types/search";

const ALIAS_TIMEOUT_MS = 1_500;

interface SearchAliasPayload {
  mbids: string[];
  updated_at: number;
}

async function withTimeout<T>(promise: PromiseLike<T>, timeoutMs: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("search alias timeout")), timeoutMs);
  });
  try {
    return await Promise.race([Promise.resolve(promise), timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function aliasKey(query: string): string {
  return `search-alias:${normalizeSearchKey(query)}`;
}

export async function getMbidsForSearchQuery(query: string): Promise<string[]> {
  const supabase = getSupabaseAdmin();
  const keys = expandSearchKeywords(query).map((kw) => aliasKey(kw));
  const mbids = new Set<string>();

  try {
    const result = await withTimeout(
      supabase.from("api_cache").select("cache_key,json_body").in("cache_key", keys),
      ALIAS_TIMEOUT_MS,
    );
    if (result.error) return [];

    for (const row of result.data ?? []) {
      try {
        const payload = JSON.parse(row.json_body) as SearchAliasPayload;
        for (const mbid of payload.mbids ?? []) {
          if (mbid) mbids.add(mbid);
        }
      } catch {
        // ignore malformed cache rows
      }
    }
  } catch {
    return [];
  }

  return [...mbids];
}

export async function saveSearchAlias(query: string, artists: Artist[]): Promise<void> {
  const uuidMbids = artists
    .map((a) => a.mbid)
    .filter((mbid) => /^[0-9a-f-]{36}$/i.test(mbid));
  if (uuidMbids.length === 0) return;

  const payload: SearchAliasPayload = { mbids: uuidMbids, updated_at: Date.now() };
  const body = JSON.stringify(payload);
  const keys = new Set<string>();

  for (const kw of expandSearchKeywords(query)) {
    keys.add(aliasKey(kw));
  }
  const latin = resolveLatinSearchName(query);
  if (latin !== query) {
    for (const kw of expandSearchKeywords(latin)) {
      keys.add(aliasKey(kw));
    }
  }
  for (const artist of artists) {
    for (const kw of expandSearchKeywords(artist.name)) {
      keys.add(aliasKey(kw));
    }
    for (const kr of koreanAliasesForArtistName(artist.name)) {
      keys.add(aliasKey(kr));
    }
  }

  const supabase = getSupabaseAdmin();
  const rows = [...keys].map((cache_key) => ({
    cache_key,
    source: "search-alias",
    json_body: body,
    fetched_at: Date.now(),
    expires_at: null,
  }));

  try {
    await withTimeout(
      supabase.from("api_cache").upsert(rows, { onConflict: "cache_key" }),
      ALIAS_TIMEOUT_MS,
    );
  } catch {
    // alias 저장 실패는 검색 응답을 막지 않음
  }
}
