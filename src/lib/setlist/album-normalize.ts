/**
 * Last.fm 등에서 받은 앨범명을 setlist.fm 통계처럼 넓은 범위로 묶기 위한 정규화.
 * Deluxe/Expanded 등 에디션 접미사는 제거하고 기본 앨범명으로 합친다.
 */
export function normalizeAlbumName(albumName: string): string {
  let normalized = albumName.trim();
  if (!normalized) return normalized;

  const suffixPatterns = [
    /\s*\(deluxe[^)]*\)/gi,
    /\s*\(expanded[^)]*\)/gi,
    /\s*\(special edition\)/gi,
    /\s*\(limited edition\)/gi,
    /\s*\(anniversary edition\)/gi,
    /\s*\(remaster(ed)?[^)]*\)/gi,
    /\s*\(super deluxe[^)]*\)/gi,
    /\s*-\s*deluxe edition$/gi,
    /\s*-\s*deluxe$/gi,
  ];

  for (const pattern of suffixPatterns) {
    normalized = normalized.replace(pattern, "");
  }

  return normalized.replace(/\s{2,}/g, " ").trim();
}
