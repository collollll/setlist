/** setlist.fm 데이터 소스 모드 (서버 전용) */
export function isSetlistDummyMode(): boolean {
  const value = process.env.SETLIST_USE_DUMMY?.trim().toLowerCase();
  if (value === "false" || value === "0") return false;
  if (value === "true" || value === "1") return true;
  return false;
}

export function isSetlistDummyFallbackEnabled(): boolean {
  if (isSetlistDummyMode()) return true;
  const value = process.env.SETLIST_FALLBACK_DUMMY?.trim().toLowerCase();
  return value !== "false" && value !== "0";
}

export function shouldSkipExternalEnrichment(): boolean {
  return isSetlistDummyMode() || process.env.SKIP_EXTERNAL_ENRICHMENT === "true";
}
