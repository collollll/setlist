/** 짧은 공연 메모(tour debut 등) — 곡 제목 옆 소형 배지 */
export function isInlineSongInfo(info: string): boolean {
  const trimmed = info.trim();
  if (!trimmed) return false;
  if (/^with\s+/i.test(trimmed)) return false;
  if (trimmed.length > 24) return false;
  if (/\bdebut\b/i.test(trimmed)) return true;
  return trimmed.length <= 18;
}

export function formatWithArtistLabel(withArtist: string): string {
  const trimmed = withArtist.trim();
  if (/^with\s+/i.test(trimmed)) return trimmed;
  return `with ${trimmed}`;
}
