import { parseSetlistDate, setlistFetch } from "@/api/setlist";
import type { SetlistFmSetlistsResponse } from "@/types/setlistfm";

function yearFromEventDate(eventDate: string): number | undefined {
  const iso = parseSetlistDate(eventDate);
  const year = new Date(iso).getFullYear();
  return Number.isFinite(year) ? year : undefined;
}

function formatActivePeriod(minYear: number, maxYear: number): string {
  return minYear === maxYear ? `${minYear}` : `${minYear}–${maxYear}`;
}

export async function fetchActivePeriodFromSetlistFm(mbid: string): Promise<string | undefined> {
  try {
    const page1 = await setlistFetch<SetlistFmSetlistsResponse>(`/artist/${mbid}/setlists?p=1`);
    const firstPage = page1.setlist ?? [];
    if (firstPage.length === 0) return undefined;

    const total = page1.total ?? firstPage.length;
    const itemsPerPage = page1.itemsPerPage ?? 20;
    const lastPageNum = Math.max(1, Math.ceil(total / itemsPerPage));

    const maxYear = yearFromEventDate(firstPage[0].eventDate);
    if (maxYear === undefined) return undefined;

    let minYear = yearFromEventDate(firstPage[firstPage.length - 1].eventDate);
    if (minYear === undefined) return undefined;

    if (lastPageNum > 1) {
      const lastPage = await setlistFetch<SetlistFmSetlistsResponse>(
        `/artist/${mbid}/setlists?p=${lastPageNum}`,
      );
      const lastPageSetlists = lastPage.setlist ?? [];
      if (lastPageSetlists.length > 0) {
        const oldestYear = yearFromEventDate(
          lastPageSetlists[lastPageSetlists.length - 1].eventDate,
        );
        if (oldestYear !== undefined) {
          minYear = oldestYear;
        }
      }
    }

    return formatActivePeriod(minYear, maxYear);
  } catch {
    return undefined;
  }
}
