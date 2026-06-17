import type { PeriodFilterId } from "@/types/artist";
import type { Setlist } from "@/types/search";

export function getPeriodCutoffDate(period: PeriodFilterId): Date | null {
  if (period === "all") return null;

  const now = new Date();
  const cutoff = new Date(now);

  switch (period) {
    case "1y":
      cutoff.setFullYear(now.getFullYear() - 1);
      return cutoff;
    case "6m":
      cutoff.setMonth(now.getMonth() - 6);
      return cutoff;
    case "3m":
      cutoff.setMonth(now.getMonth() - 3);
      return cutoff;
    default:
      return null;
  }
}

export function filterSetlistsByPeriod(setlists: Setlist[], period: PeriodFilterId): Setlist[] {
  const cutoff = getPeriodCutoffDate(period);
  if (!cutoff) return setlists;

  return setlists.filter((setlist) => new Date(setlist.eventDate) >= cutoff);
}

export function filterSetlistsByTour(setlists: Setlist[], tour: string | null): Setlist[] {
  if (!tour) return setlists;
  return setlists.filter((setlist) => setlist.tour?.name === tour);
}

export function getUniqueTours(setlists: Setlist[]): string[] {
  const tours = new Set<string>();
  for (const setlist of setlists) {
    if (setlist.tour?.name) {
      tours.add(setlist.tour.name);
    }
  }
  return [...tours].sort((a, b) => a.localeCompare(b));
}

export function computeActivePeriod(setlists: Setlist[]): string | undefined {
  if (setlists.length === 0) return undefined;

  const years = setlists
    .map((setlist) => new Date(setlist.eventDate).getFullYear())
    .filter((year) => Number.isFinite(year));

  if (years.length === 0) return undefined;

  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  return minYear === maxYear ? `${minYear}` : `${minYear}–${maxYear}`;
}

export type ConcertStatus = "ongoing" | "upcoming" | "past";

export function getConcertStatus(eventDate: string): ConcertStatus {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const event = new Date(eventDate);
  event.setHours(0, 0, 0, 0);

  if (event.getTime() === today.getTime()) return "ongoing";
  if (event.getTime() > today.getTime()) return "upcoming";
  return "past";
}

export function sortConcertsByStatusPriority<T extends { eventDate: string }>(items: T[]): T[] {
  const order: Record<ConcertStatus, number> = { ongoing: 0, upcoming: 1, past: 2 };

  return [...items].sort((a, b) => {
    const statusDiff =
      order[getConcertStatus(a.eventDate)] - order[getConcertStatus(b.eventDate)];
    if (statusDiff !== 0) return statusDiff;
    return new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime();
  });
}
