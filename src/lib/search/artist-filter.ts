import { stripArtistDisambiguation } from "@/lib/artist-name";
import type { Artist } from "@/types/search";

const COLLABORATION_PATTERNS = [
  /\bft\.?\s/i,
  /\bfeat\.?\s/i,
  /\bfeaturing\b/i,
  /\bwith\b/i,
  /\s&\s/,
  /\s,\s/,
  /\s+\+\s+/,
  /\s+\/\s+/,
  /\svs\.?\s/i,
];

const NON_LATIN_QUERY_PATTERN = /[^\u0000-\u007F]/;

export function isCollaborationArtistName(name: string): boolean {
  return COLLABORATION_PATTERNS.some((pattern) => pattern.test(name));
}

function normalizeName(name: string): string {
  return stripArtistDisambiguation(name).trim().toLowerCase();
}

function isExactMatch(name: string, query: string): boolean {
  const normalizedName = normalizeName(name);
  const normalizedQuery = query.trim().toLowerCase();
  return normalizedName === normalizedQuery;
}

function isSimilarArtistName(name: string, query: string): boolean {
  const normalizedName = normalizeName(name);
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedName === normalizedQuery) return false;

  const queryFirstWord = normalizedQuery.split(/\s+/)[0];
  if (queryFirstWord.length >= 2) {
    return normalizedName.startsWith(queryFirstWord);
  }

  return (
    normalizedName.startsWith(normalizedQuery) || normalizedName.includes(normalizedQuery)
  );
}

export function getExactMatchArtists(artists: Artist[], query: string): Artist[] {
  return artists.filter((artist) => isExactMatch(artist.name, query));
}

export function filterSearchResultArtists(artists: Artist[], query: string): Artist[] {
  if (NON_LATIN_QUERY_PATTERN.test(query)) {
    return artists.filter((artist) => !isCollaborationArtistName(artist.name));
  }

  const exactMatches = artists.filter((artist) => isExactMatch(artist.name, query));
  const exactIds = new Set(exactMatches.map((artist) => artist.mbid));

  const related = artists.filter(
    (artist) =>
      !exactIds.has(artist.mbid) &&
      !isCollaborationArtistName(artist.name) &&
      isSimilarArtistName(artist.name, query),
  );

  return [...exactMatches, ...related];
}
