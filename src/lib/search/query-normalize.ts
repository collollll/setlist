/** 검색어 정규화 — 공백/대소문자 차이 흡수 */
export function normalizeSearchKey(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, "");
}

const HANGUL_RE = /[\uAC00-\uD7AF]/;

export function hasHangul(text: string): boolean {
  return HANGUL_RE.test(text);
}

/** DB/API에 시도할 검색어 변형 목록 */
export function expandSearchKeywords(query: string): string[] {
  const trimmed = query.trim();
  const variants = new Set<string>();
  if (trimmed) variants.add(trimmed);
  const collapsed = trimmed.replace(/\s+/g, "");
  if (collapsed) variants.add(collapsed);
  const lower = trimmed.toLowerCase();
  if (lower) variants.add(lower);
  const lowerCollapsed = collapsed.toLowerCase();
  if (lowerCollapsed) variants.add(lowerCollapsed);
  return [...variants];
}
