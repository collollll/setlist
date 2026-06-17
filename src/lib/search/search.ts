import {
  AUTOCOMPLETE_MAX_ITEMS,
  AUTOCOMPLETE_MIN_LENGTH,
  type Artist,
  type Setlist,
} from "@/types/search";
import { hasHangul } from "@/lib/search/query-normalize";
import { resolveLatinSearchName } from "@/lib/search/cross-script";

function normalizeForMatch(value: string): string {
  return value.trim().toLowerCase();
}

function toIsoDate(value: string): string {
  const trimmed = value.trim();
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (iso) return trimmed;
  const dmy = /^(\d{2})-(\d{2})-(\d{4})$/.exec(trimmed);
  if (!dmy) return trimmed;
  const [, dd, mm, yyyy] = dmy;
  return `${yyyy}-${mm}-${dd}`;
}

function getArtistMatchName(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*$/, "").trim().toLowerCase();
}

export function normalizeSearchQuery(query: string): string {
  return query.trim();
}

export function isValidSearchQuery(query: string): boolean {
  return normalizeSearchQuery(query).length > 0;
}

export function shouldFetchAutocomplete(query: string): boolean {
  return normalizeSearchQuery(query).length >= AUTOCOMPLETE_MIN_LENGTH;
}

export function limitAutocompleteResults<T>(items: T[]): T[] {
  return items.slice(0, AUTOCOMPLETE_MAX_ITEMS);
}

export function sortArtistsByQueryRelevance(
  artists: Artist[],
  query: string,
  setlistCounts?: Map<string, number>,
): Artist[] {
  const sortBySetlistCount = (list: Artist[]) =>
    [...list].sort(
      (a, b) => (setlistCounts?.get(b.mbid) ?? 0) - (setlistCounts?.get(a.mbid) ?? 0),
    );

  const matchQuery = hasHangul(query)
    ? normalizeForMatch(resolveLatinSearchName(query))
    : normalizeForMatch(query);

  const startsWith: Artist[] = [];
  const contains: Artist[] = [];

  for (const artist of artists) {
    const name = normalizeForMatch(artist.name);
    const stripped = getArtistMatchName(artist.name);

    if (name.startsWith(matchQuery) || stripped.startsWith(matchQuery)) {
      startsWith.push(artist);
    } else if (name.includes(matchQuery) || stripped.includes(matchQuery)) {
      contains.push(artist);
    }
  }

  if (startsWith.length === 0 && contains.length === 0 && artists.length > 0) {
    return sortBySetlistCount(artists);
  }

  return [...sortBySetlistCount(startsWith), ...sortBySetlistCount(contains)];
}

export function sortSetlistsByDateDesc(setlists: Setlist[]): Setlist[] {
  return [...setlists].sort(
    (a, b) => new Date(toIsoDate(b.eventDate)).getTime() - new Date(toIsoDate(a.eventDate)).getTime(),
  );
}

export function formatSetlistDate(eventDate: string): string {
  return toIsoDate(eventDate);
}

export function formatSetlistLocation(setlist: Setlist): string {
  const { name, country } = setlist.venue.city;
  return `${name}, ${country.name}`;
}

export function getSetlistConcertTitle(setlist: {
  artist: { name: string };
  tour?: { name: string };
  venue: { name: string; city: { name: string; stateCode?: string; country: { name: string } } };
  eventDate: string;
}): string {
  const tour = setlist.tour?.name?.trim();
  if (tour) return tour;

  const venue = setlist.venue.name.trim();
  const city = setlist.venue.city.name.trim();
  if (venue) {
    if (city && !venue.toLowerCase().includes(city.toLowerCase())) {
      return `${venue}, ${city}`;
    }
    return venue;
  }

  const year = formatSetlistDate(setlist.eventDate).slice(0, 4);
  return `${city}, ${year}`;
}
