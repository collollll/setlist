import { MemoryCache } from "@/lib/cache/memory-cache";
import { mapSetlist, setlistFetch } from "@/api/setlist";
import { filterSetlistsByPeriod, getPeriodCutoffDate } from "@/lib/artist/filters";
import { upsertSetlistSongsFromDetail } from "@/lib/supabase/setlist-store";
import { CONCERTS_PAGE_SIZE, type ArtistSetlistsResponse, type PeriodFilterId } from "@/types/artist";
import type { Setlist } from "@/types/search";
import type { SetlistFmSetlist, SetlistFmSetlistsResponse } from "@/types/setlistfm";
import { sortSetlistsByDateDesc } from "@/lib/search";
import { dedupeSetlistsWithDbSongs } from "@/lib/setlist/dedupe";
import { getSetlistSongSignatures } from "@/lib/supabase/setlist-store";

const setlistSummaryCache = new MemoryCache<Setlist[]>();
const setlistDetailCache = new MemoryCache<{
  setlist: Setlist;
  sets: Array<{ encore?: number; song?: Array<{ name: string }> | { name: string } }>;
}>();

function isUuidMbid(mbid: string): boolean {
  return /^[0-9a-f-]{36}$/i.test(mbid);
}

export async function fetchAllArtistSetlistSummaries(
  mbid: string,
  options?: { maxPages?: number },
): Promise<Setlist[]> {
  if (!isUuidMbid(mbid)) return [];

  const cacheKey = options?.maxPages ? `${mbid}:p${options.maxPages}` : `${mbid}:all`;
  if (setlistSummaryCache.has(cacheKey)) {
    return setlistSummaryCache.get(cacheKey) ?? [];
  }

  const summaries: Setlist[] = [];
  let apiTotal = 0;
  let itemsPerPage = 20;
  let page = 1;

  while (true) {
    if (options?.maxPages && page > options.maxPages) break;

    const data = await setlistFetch<SetlistFmSetlistsResponse>(
      `/artist/${mbid}/setlists?p=${page}`,
    );
    apiTotal = data.total ?? apiTotal;
    itemsPerPage = data.itemsPerPage ?? itemsPerPage;
    summaries.push(...(data.setlist ?? []).map(mapSetlist));

    if (!apiTotal || page * itemsPerPage >= apiTotal) break;
    page += 1;
  }

  const sorted = sortSetlistsByDateDesc(summaries);
  setlistSummaryCache.set(cacheKey, sorted);
  return sorted;
}

export async function fetchArtistSetlistSummariesForStats(
  mbid: string,
  period: PeriodFilterId,
): Promise<{ summaries: Setlist[]; apiTotal: number }> {
  if (!isUuidMbid(mbid)) return { summaries: [], apiTotal: 0 };

  const cacheKey = `${mbid}:stats:${period}`;
  if (setlistSummaryCache.has(cacheKey)) {
    const cached = setlistSummaryCache.get(cacheKey) ?? [];
    return { summaries: cached, apiTotal: cached.length };
  }

  const cutoff = getPeriodCutoffDate(period);
  const summaries: Setlist[] = [];
  let apiTotal = 0;
  let itemsPerPage = 20;
  let page = 1;

  while (true) {
    const data = await setlistFetch<SetlistFmSetlistsResponse>(
      `/artist/${mbid}/setlists?p=${page}`,
    );
    apiTotal = data.total ?? apiTotal;
    itemsPerPage = data.itemsPerPage ?? itemsPerPage;
    const pageSetlists = (data.setlist ?? []).map(mapSetlist);

    if (pageSetlists.length === 0) break;

    summaries.push(...pageSetlists);

    if (cutoff) {
      const oldestOnPage = pageSetlists[pageSetlists.length - 1];
      if (new Date(oldestOnPage.eventDate) < cutoff) {
        break;
      }
    }

    if (!apiTotal || page * itemsPerPage >= apiTotal) break;
    page += 1;
  }

  const filtered = cutoff ? filterSetlistsByPeriod(summaries, period) : summaries;
  const sorted = sortSetlistsByDateDesc(filtered);
  setlistSummaryCache.set(cacheKey, sorted);
  const scopedTotal = cutoff ? sorted.length : Math.max(apiTotal, sorted.length);
  return { summaries: sorted, apiTotal: scopedTotal };
}

export async function fetchArtistSetlistsPage(
  mbid: string,
  page: number,
): Promise<ArtistSetlistsResponse> {
  if (!isUuidMbid(mbid)) {
    return { setlists: [], page: 1, totalPages: 1, total: 0 };
  }

  const safeRequestedPage = Math.max(1, Number.isFinite(page) ? page : 1);
  const firstOffset = (safeRequestedPage - 1) * CONCERTS_PAGE_SIZE;
  const firstApiPage = Math.floor(firstOffset / 20) + 1;

  const data = await setlistFetch<SetlistFmSetlistsResponse>(
    `/artist/${mbid}/setlists?p=${firstApiPage}`,
  );
  const total = data.total ?? 0;
  const itemsPerPage = data.itemsPerPage ?? 20;
  const totalPages = Math.max(1, Math.ceil(total / CONCERTS_PAGE_SIZE));
  const safePage = Math.min(safeRequestedPage, totalPages);
  const safeOffset = (safePage - 1) * CONCERTS_PAGE_SIZE;
  const targetApiPage = Math.floor(safeOffset / itemsPerPage) + 1;

  let setlists = (data.setlist ?? []).map(mapSetlist);
  if (targetApiPage !== firstApiPage) {
    const corrected = await setlistFetch<SetlistFmSetlistsResponse>(
      `/artist/${mbid}/setlists?p=${targetApiPage}`,
    );
    setlists = (corrected.setlist ?? []).map(mapSetlist);
  }

  const sorted = sortSetlistsByDateDesc(setlists);
  const offsetInApiPage = safeOffset % itemsPerPage;
  const paged = sorted.slice(offsetInApiPage, offsetInApiPage + CONCERTS_PAGE_SIZE);
  const deduped = await dedupeSetlistsWithDbSongs(paged, getSetlistSongSignatures);

  return {
    setlists: deduped,
    page: safePage,
    totalPages,
    total,
  };
}

interface SetlistDetailResponse extends SetlistFmSetlist {
  sets?: {
    set?: Array<{
      encore?: number;
      song?: Array<{ name: string; tape?: boolean }> | { name: string; tape?: boolean };
    }>;
  };
}

export async function fetchSetlistSongDetail(setlistId: string) {
  if (setlistDetailCache.has(setlistId)) {
    return setlistDetailCache.get(setlistId)!;
  }

  const data = await setlistFetch<SetlistDetailResponse>(`/setlist/${setlistId}`);
  try {
    await upsertSetlistSongsFromDetail(data);
  } catch {
    // 통계 수집은 지속하되 DB 저장 실패는 무시
  }
  const sets = data.sets?.set;
  const setList = Array.isArray(sets) ? sets : sets ? [sets] : [];
  const result = { setlist: mapSetlist(data), sets: setList };
  setlistDetailCache.set(setlistId, result);
  return result;
}

export function clearArtistSetlistCachesForTests(): void {
  setlistSummaryCache.clear();
  setlistDetailCache.clear();
}
