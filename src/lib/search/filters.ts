import type { FilterOption, FilterOptions, SearchFilters, Setlist } from "@/types/search";
import { toFilterDisplayLabel, normalizeFilterField } from "./filter-labels";
import { formatSetlistDate, sortSetlistsByDateDesc } from "./search";

function countBy<T>(items: T[], keyFn: (item: T) => string): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) {
    const key = keyFn(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

function toSortedOptions(counts: Map<string, number>): FilterOption[] {
  return [...counts.entries()]
    .map(([value, count]) => ({
      value,
      label: toFilterDisplayLabel(value),
      count,
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

function toSortedDateOptions(counts: Map<string, number>): FilterOption[] {
  return [...counts.entries()]
    .map(([value, count]) => ({
      value,
      label: value,
      count,
    }))
    .sort((a, b) => b.value.localeCompare(a.value));
}

export function buildFilterOptions(setlists: Setlist[]): FilterOptions {
  const countries = countBy(setlists, (s) => normalizeFilterField(s.venue.city.country.name));
  const venues = countBy(setlists, (s) => normalizeFilterField(s.venue.name));
  // 날짜 필터는 연도(YYYY) 기준
  const dates = countBy(setlists, (s) => formatSetlistDate(s.eventDate).slice(0, 4));
  const artists = countBy(setlists, (s) => normalizeFilterField(s.artist.name));

  return {
    countries: toSortedOptions(countries),
    dates: toSortedDateOptions(dates),
    venues: toSortedOptions(venues),
    artists: toSortedOptions(artists),
  };
}

export function applySearchFilters(setlists: Setlist[], filters: SearchFilters): Setlist[] {
  return setlists.filter((setlist) => {
    if (filters.country !== null) {
      const country = normalizeFilterField(setlist.venue.city.country.name);
      if (country !== filters.country) return false;
    }
    if (filters.venue !== null) {
      const venue = normalizeFilterField(setlist.venue.name);
      if (venue !== filters.venue) return false;
    }
    // date 필터는 YYYY 연도 기준
    if (filters.date !== null && !formatSetlistDate(setlist.eventDate).startsWith(filters.date)) {
      return false;
    }
    if (filters.artist !== null) {
      const artist = normalizeFilterField(setlist.artist.name);
      if (artist !== filters.artist) return false;
    }
    return true;
  });
}

export function getFilteredSetlists(
  setlists: Setlist[],
  filters: SearchFilters,
): Setlist[] {
  const filtered = applySearchFilters(setlists, filters);
  return sortSetlistsByDateDesc(filtered);
}

export function createEmptyFilters(): SearchFilters {
  return { country: null, date: null, venue: null, artist: null };
}

export function hasActiveFilters(filters: SearchFilters): boolean {
  return Boolean(
    filters.country !== null ||
      filters.date !== null ||
      filters.venue !== null ||
      filters.artist !== null,
  );
}
