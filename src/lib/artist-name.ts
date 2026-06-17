export function stripArtistDisambiguation(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*$/, "").trim();
}
