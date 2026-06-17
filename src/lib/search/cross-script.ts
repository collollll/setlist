import { getSupabaseAdmin } from "@/lib/supabase/server";
import { getMbidsForSearchQuery } from "@/lib/supabase/search-alias";
import { expandSearchKeywords, hasHangul, normalizeSearchKey } from "@/lib/search/query-normalize";

/** 라틴 표기 → 한글 검색 별칭 (확장 가능) */
const LATIN_KOREAN_ALIASES: Record<string, string[]> = {
  coldplay: ["콜드플레이", "콜드 플레이"],
  bts: ["방탄소년단", "방탄"],
  "black pink": ["블랙핑크", "블핑"],
  blackpink: ["블랙핑크", "블핑"],
  "taylor swift": ["테일러 스위프트", "테일러스위프트"],
  "ed sheeran": ["에드 시런", "에드시런"],
  "bruno mars": ["브루노 마스", "브루노마스"],
};

const KOREAN_TO_LATIN = new Map<string, string>();
for (const [latin, koreans] of Object.entries(LATIN_KOREAN_ALIASES)) {
  for (const kr of koreans) {
    KOREAN_TO_LATIN.set(normalizeSearchKey(kr), latin);
  }
}

export function resolveLatinSearchName(query: string): string {
  const key = normalizeSearchKey(query);
  return KOREAN_TO_LATIN.get(key) ?? query;
}

export function koreanAliasesForArtistName(artistName: string): string[] {
  const key = normalizeSearchKey(artistName);
  for (const [latin, koreans] of Object.entries(LATIN_KOREAN_ALIASES)) {
    if (normalizeSearchKey(latin) === key) return koreans;
  }
  return [];
}

/** DB 별칭·한글 매핑을 반영한 setlist.fm API 검색어 */
export async function resolveSetlistApiSearchName(query: string): Promise<string> {
  try {
    const mbids = await getMbidsForSearchQuery(query);
    if (mbids.length > 0) {
      const supabase = getSupabaseAdmin();
      const result = await supabase.from("artists").select("name").eq("mbid", mbids[0]).maybeSingle();
      const row = result.data as { name?: string } | null;
      if (row?.name?.trim()) return row.name.trim();
    }
  } catch {
    // DB 별칭 조회 실패 시 아래 폴백
  }

  if (hasHangul(query)) {
    const latin = resolveLatinSearchName(query);
    if (latin !== query) return latin;
  }

  return query;
}

export function expandApiSearchQueries(query: string): string[] {
  const terms = new Set<string>();
  for (const kw of expandSearchKeywords(query)) {
    if (kw) terms.add(kw);
  }
  const latin = resolveLatinSearchName(query);
  if (latin && latin !== query) {
    for (const kw of expandSearchKeywords(latin)) {
      if (kw) terms.add(kw);
    }
  }
  return [...terms];
}
