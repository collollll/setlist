import type { Artist } from "@/types/search";

export function getArtistsForImageEnrichment(artists: Artist[], _searchQuery: string): Artist[] {
  return artists;
}

export function mergeEnrichedArtists(allArtists: Artist[], enriched: Artist[]): Artist[] {
  const enrichedMap = new Map(enriched.map((artist) => [artist.mbid, artist]));
  return allArtists.map((artist) => enrichedMap.get(artist.mbid) ?? artist);
}
