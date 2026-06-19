import { SetlistApiError, isSetlistNotFound } from "@/api/setlist-errors";
import { MemoryCache } from "@/lib/cache/memory-cache";
import {
  readSetlistFmDiskCache,
  writeSetlistFmDiskCache,
} from "@/lib/cache/setlistfm-disk-cache";
import { resolveSetlistApiSearchName, resolveLatinSearchName } from "@/lib/search/cross-script";
import { filterSearchResultArtists, getExactMatchArtists } from "@/lib/search/artist-filter";
import { hasHangul } from "@/lib/search/query-normalize";
import { sortArtistsByQueryRelevance } from "@/lib/search";
import { scheduleSearchSetlistIngest } from "@/lib/setlist/background-ingest";
import { dedupeSetlistsSemantically } from "@/lib/setlist/dedupe";
import { acquireSetlistRequestSlot, clearSetlistRateLimitForTests } from "@/lib/setlist/rate-limit";
import {
  persistSetlistFmResponse,
  searchSetlistPageFromDb,
  attachArtistImagesFromDb,
  searchSetlistFilterBaseFromDb,
} from "@/lib/supabase/setlist-store";
import { saveSearchAlias } from "@/lib/supabase/search-alias";
import type { Artist, Setlist } from "@/types/search";
import type {
  SetlistFmArtist,
  SetlistFmArtistsResponse,
  SetlistFmSetlist,
  SetlistFmSetlistsResponse,
} from "@/types/setlistfm";
import { AUTOCOMPLETE_MAX_ITEMS, SEARCH_MAX_ARTISTS } from "@/types/search";

export {
  SetlistApiError,
  isSetlistApiError,
  isSetlistNotFound,
  isSetlistRateLimited,
} from "@/api/setlist-errors";

const SETLIST_API_BASE = "https://api.setlist.fm/rest/1.0";
const AUTOCOMPLETE_FETCH_LIMIT = 20;
const SETLIST_RESPONSE_CACHE_TTL_MS = 30 * 60 * 1000;
const SETLIST_MAX_RETRIES = 2;
const SETLIST_MIN_REQUEST_INTERVAL_MS = 650;
const SETLIST_API_TIMEOUT_MS = 15_000;
const SETLIST_429_BASE_DELAY_MS = 2_000;

function resolveArtistFilterQuery(query: string): string {
  return hasHangul(query) ? resolveLatinSearchName(query) : query;
}

interface CachedSetlistResponse {
  data: unknown;
  expiresAt: number;
}

interface SetlistFetchOptions {
  allowDummyFallback?: boolean;
}

const setlistResponseCache = new MemoryCache<CachedSetlistResponse>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getCachedResponse<T>(path: string, allowStale = false): T | undefined {
  const cached = setlistResponseCache.get(path);
  if (!cached) return undefined;
  if (!allowStale && cached.expiresAt <= Date.now()) return undefined;
  return cached.data as T;
}

function setCachedResponse(path: string, data: unknown): void {
  setlistResponseCache.set(path, {
    data,
    expiresAt: Date.now() + SETLIST_RESPONSE_CACHE_TTL_MS,
  });
  void writeSetlistFmDiskCache(path, data);
}

function getApiKey(): string {
  const key = process.env.SETLIST_API_KEY;
  if (!key) {
    throw new Error("SETLIST_API_KEY is not configured");
  }
  return key;
}

export async function setlistFetch<T>(path: string, options?: SetlistFetchOptions): Promise<T> {
  const fresh = getCachedResponse<T>(path);
  if (fresh !== undefined) return fresh;

  const existing = inFlightRequests.get(path);
  if (existing) {
    return existing as Promise<T>;
  }

  const request = loadSetlistData<T>(path);
  inFlightRequests.set(path, request);

  try {
    return await request;
  } finally {
    inFlightRequests.delete(path);
  }
}

async function loadSetlistData<T>(path: string): Promise<T> {
  const diskEntry = await readSetlistFmDiskCache<T>(path);
  if (diskEntry && hasUsablePayload(diskEntry.data)) {
    setlistResponseCache.set(path, {
      data: diskEntry.data,
      expiresAt: Date.now() + SETLIST_RESPONSE_CACHE_TTL_MS,
    });
    void persistSetlistFmResponse(path, diskEntry.data).catch((error) => {
      console.error("[setlist-db] persist from disk failed:", path, error);
    });
    return diskEntry.data;
  }

  return performSetlistFetch<T>(path, diskEntry?.data);
}

function hasUsablePayload(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  const record = data as { setlist?: unknown[]; artist?: unknown[] };
  if (Array.isArray(record.setlist)) return record.setlist.length > 0;
  if (Array.isArray(record.artist)) return record.artist.length > 0;
  if ("id" in record || "name" in record) return true;
  return false;
}

async function performSetlistFetch<T>(path: string, diskFallback?: T): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < SETLIST_MAX_RETRIES; attempt += 1) {
    if (attempt > 0) {
      await sleep(SETLIST_429_BASE_DELAY_MS * 2 ** (attempt - 1));
    }

    try {
      await acquireSetlistRequestSlot(path);

      const res = await fetch(`${SETLIST_API_BASE}${path}`, {
        headers: {
          "x-api-key": getApiKey(),
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(SETLIST_API_TIMEOUT_MS),
      });

      if (res.status === 429) {
        lastError = new SetlistApiError(429);
        const stale = getCachedResponse<T>(path, true);
        if (stale !== undefined) return stale;
        throw lastError;
      }

      if (!res.ok) {
        throw new SetlistApiError(res.status);
      }

      const data = (await res.json()) as T;
      setCachedResponse(path, data);
      // DB 저장은 백그라운드로 처리해서 API 응답을 막지 않는다.
      void persistSetlistFmResponse(path, data).catch((error) => {
        console.error("[setlist-db] persist failed:", path, error);
      });
      return data;
    } catch (error) {
      lastError = error instanceof Error ? error : new SetlistApiError(0);
      const stale = getCachedResponse<T>(path, true);
      if (stale !== undefined) return stale;
    }
  }

  const stale = getCachedResponse<T>(path, true);
  if (stale !== undefined) return stale;

  if (diskFallback !== undefined) return diskFallback;

  throw lastError ?? new SetlistApiError(429);
}

export function parseSetlistDate(eventDate: string): string {
  const [dd, mm, yyyy] = eventDate.split("-");
  if (!dd || !mm || !yyyy) return eventDate;
  return `${yyyy}-${mm}-${dd}`;
}

export function toArtistId(artist: SetlistFmArtist): string {
  if (artist.mbid) return artist.mbid;
  if (artist.tmid) return `tmid-${artist.tmid}`;
  return `url-${encodeURIComponent(artist.url ?? artist.name)}`;
}

export function mapArtist(artist: SetlistFmArtist): Artist {
  return {
    mbid: toArtistId(artist),
    name: artist.disambiguation ? `${artist.name} (${artist.disambiguation})` : artist.name,
  };
}

export function mapSetlist(setlist: SetlistFmSetlist): Setlist {
  return {
    id: setlist.id,
    eventDate: parseSetlistDate(setlist.eventDate),
    artist: {
      mbid: toArtistId(setlist.artist),
      name: setlist.artist.name,
    },
    venue: {
      name: setlist.venue.name,
      city: {
        name: setlist.venue.city.name,
        stateCode: setlist.venue.city.stateCode,
        country: {
          name: setlist.venue.city.country.name,
          code: setlist.venue.city.country.code,
        },
      },
    },
    tour: setlist.tour ? { name: setlist.tour.name } : undefined,
  };
}

export function buildArtistSearchPath(artistName: string, page = 1): string {
  const params = new URLSearchParams({
    artistName,
    sort: "relevance",
    p: String(page),
  });
  return `/search/artists?${params.toString()}`;
}

export function buildSetlistSearchPath(artistName: string, page = 1): string {
  const params = new URLSearchParams({
    artistName,
    p: String(page),
  });
  return `/search/setlists?${params.toString()}`;
}

export async function searchArtists(artistName: string): Promise<Artist[]> {
  const data = await setlistFetch<SetlistFmArtistsResponse>(
    buildArtistSearchPath(artistName),
  );
  return (data.artist ?? []).map(mapArtist);
}

export async function searchSetlists(artistName: string): Promise<Setlist[]> {
  const data = await setlistFetch<SetlistFmSetlistsResponse>(
    buildSetlistSearchPath(artistName),
  );
  return (data.setlist ?? []).map(mapSetlist);
}

export async function searchAllArtists(artistName: string): Promise<Artist[]> {
  const artists: Artist[] = [];
  const seen = new Set<string>();
  let page = 1;
  let total = 0;
  let itemsPerPage = 20;

  while (true) {
    const data = await setlistFetch<SetlistFmArtistsResponse>(
      buildArtistSearchPath(artistName, page),
      { allowDummyFallback: false },
    );
    for (const item of (data.artist ?? []).map(mapArtist)) {
      if (seen.has(item.mbid)) continue;
      seen.add(item.mbid);
      artists.push(item);
    }
    total = data.total ?? total;
    itemsPerPage = data.itemsPerPage ?? itemsPerPage;
    if (!total || page * itemsPerPage >= total) break;
    page += 1;
  }

  return artists;
}

export async function searchAllSetlists(artistName: string): Promise<Setlist[]> {
  const setlists: Setlist[] = [];
  const seen = new Set<string>();
  let page = 1;
  let total = 0;
  let itemsPerPage = 20;

  while (true) {
    const data = await setlistFetch<SetlistFmSetlistsResponse>(
      buildSetlistSearchPath(artistName, page),
      { allowDummyFallback: false },
    );
    for (const item of (data.setlist ?? []).map(mapSetlist)) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      setlists.push(item);
    }
    total = data.total ?? total;
    itemsPerPage = data.itemsPerPage ?? itemsPerPage;
    if (!total || page * itemsPerPage >= total) break;
    page += 1;
  }

  return setlists;
}

export async function searchAutocomplete(artistName: string): Promise<Artist[]> {
  const data = await setlistFetch<SetlistFmArtistsResponse>(
    buildArtistSearchPath(artistName),
  );
  const matchedArtists = (data.artist ?? []).map(mapArtist).slice(0, AUTOCOMPLETE_FETCH_LIMIT);
  const sorted = sortArtistsByQueryRelevance(matchedArtists, artistName);
  return sorted.slice(0, AUTOCOMPLETE_MAX_ITEMS);
}

function isUuidMbid(mbid: string): boolean {
  return /^[0-9a-f-]{36}$/i.test(mbid);
}

async function resolveSetlistTotalForArtists(
  artists: Artist[],
  filterQuery: string,
  fallbackTotal: number,
  pageSize: number,
): Promise<{ total: number; totalPages: number }> {
  const exactMatches = getExactMatchArtists(artists, filterQuery);
  if (exactMatches.length !== 1 || !isUuidMbid(exactMatches[0].mbid)) {
    return {
      total: fallbackTotal,
      totalPages: Math.max(1, Math.ceil(fallbackTotal / pageSize)),
    };
  }

  try {
    const data = await setlistFetch<SetlistFmSetlistsResponse>(
      `/artist/${exactMatches[0].mbid}/setlists?p=1`,
      { allowDummyFallback: false },
    );
    const artistTotal = data.total ?? fallbackTotal;
    const artistPageSize = data.itemsPerPage ?? pageSize;
    return {
      total: artistTotal,
      totalPages: Math.max(1, Math.ceil(artistTotal / artistPageSize)),
    };
  } catch {
    return {
      total: fallbackTotal,
      totalPages: Math.max(1, Math.ceil(fallbackTotal / pageSize)),
    };
  }
}

export async function searchByArtistNamePage(
  artistName: string,
  page: number,
): Promise<{
  artists: Artist[];
  setlists: Setlist[];
  filterBaseSetlists?: Setlist[];
  total: number;
  totalPages: number;
  page: number;
}> {
  const safePage = Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1;
  const apiSearchName = await resolveSetlistApiSearchName(artistName);
  const filterQuery = resolveArtistFilterQuery(artistName);
  let dbData:
    | { artists: Artist[]; setlists: Setlist[]; total: number; totalPages: number; page: number }
    | null = null;
  let filterBaseSetlists: Setlist[] = [];
  try {
    const [dbPage, dbFilterBase] = await Promise.all([
      searchSetlistPageFromDb(artistName, safePage, 20),
      searchSetlistFilterBaseFromDb(artistName),
    ]);
    dbData = dbPage;
    filterBaseSetlists = dbFilterBase;
  } catch (error) {
    // DB가 느리거나 실패하면 API 경로로 즉시 폴백
    console.error("[setlist-db] search fallback to API:", error);
  }

  const fetchApiTotalCount = async (): Promise<{ total: number; totalPages: number }> => {
    try {
      const totalResp = await setlistFetch<SetlistFmSetlistsResponse>(
        buildSetlistSearchPath(apiSearchName, 1),
        { allowDummyFallback: false },
      );
      const apiTotal = totalResp.total ?? 0;
      const apiPageSize = totalResp.itemsPerPage ?? 20;
      return {
        total: apiTotal,
        totalPages: Math.max(1, Math.ceil(apiTotal / apiPageSize)),
      };
    } catch (error) {
      if (isSetlistNotFound(error)) {
        return { total: 0, totalPages: 1 };
      }
      throw error;
    }
  };

  // 셋리스트 total이 있을 때만 DB 페이지 응답 사용 (아티스트만 있고 셋리스트 0건이면 API로 폴백)
  const hasDbSeed = Boolean(dbData && dbData.total > 0);
  // DB 데이터가 있으면 우선 즉시 응답하고, 신선도 갱신은 백그라운드로 진행한다.
  if (hasDbSeed && dbData) {
    const apiTotal = await fetchApiTotalCount();
    const filtered = filterSearchResultArtists(dbData.artists, filterQuery);
    const sorted = sortArtistsByQueryRelevance(filtered, filterQuery);
    const artistsWithImages = await attachArtistImagesFromDb(sorted.slice(0, SEARCH_MAX_ARTISTS));
    const resolvedTotal = await resolveSetlistTotalForArtists(
      sorted,
      filterQuery,
      apiTotal.total,
      20,
    );
    scheduleSearchSetlistIngest(apiSearchName, resolvedTotal.totalPages, safePage);
    void (async () => {
      try {
        await setlistFetch<SetlistFmSetlistsResponse>(
          buildSetlistSearchPath(apiSearchName, safePage),
          { allowDummyFallback: false },
        );
      } catch (error) {
        console.error("[setlist-db] background refresh failed:", error);
      }
    })();
    return {
      artists: artistsWithImages,
      setlists: dbData.setlists,
      filterBaseSetlists: filterBaseSetlists.length > 0 ? filterBaseSetlists : dbData.setlists,
      total: resolvedTotal.total,
      totalPages: resolvedTotal.totalPages,
      page: dbData.page,
    };
  }

  const [artistsResp, setlistsResp] = await Promise.all([
    setlistFetch<SetlistFmArtistsResponse>(buildArtistSearchPath(apiSearchName, 1), {
      allowDummyFallback: false,
    }).catch((error) => {
      if (isSetlistNotFound(error)) return { artist: [], total: 0, itemsPerPage: 20 } as SetlistFmArtistsResponse;
      throw error;
    }),
    setlistFetch<SetlistFmSetlistsResponse>(buildSetlistSearchPath(apiSearchName, safePage), {
      allowDummyFallback: false,
    }).catch((error) => {
      if (isSetlistNotFound(error)) return { setlist: [], total: 0, itemsPerPage: 20 } as SetlistFmSetlistsResponse;
      throw error;
    }),
  ]);
  const artists = (artistsResp.artist ?? []).map(mapArtist);
  const setlists = (setlistsResp.setlist ?? []).map(mapSetlist);
  const total = setlistsResp.total ?? setlists.length;
  const pageSize = setlistsResp.itemsPerPage ?? 20;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(1, safePage), totalPages);

  const mergedArtists = new Map<string, Artist>();
  for (const item of dbData?.artists ?? []) mergedArtists.set(item.mbid, item);
  for (const item of artists) mergedArtists.set(item.mbid, item);
  const mergedSetlists = new Map<string, Setlist>();
  for (const item of dbData?.setlists ?? []) mergedSetlists.set(item.id, item);
  for (const item of setlists) mergedSetlists.set(item.id, item);

  const filtered = filterSearchResultArtists([...mergedArtists.values()], filterQuery);
  const sorted = sortArtistsByQueryRelevance(filtered, filterQuery);

  void saveSearchAlias(artistName, sorted);
  scheduleSearchSetlistIngest(apiSearchName, totalPages, currentPage);

  const artistsWithImages = await attachArtistImagesFromDb(sorted.slice(0, SEARCH_MAX_ARTISTS));

  const mergedSetlistValues = [...mergedSetlists.values()];
  const dedupedSetlists = dedupeSetlistsSemantically(mergedSetlistValues);
  const dedupedFilterBase =
    filterBaseSetlists.length > 0
      ? dedupeSetlistsSemantically(filterBaseSetlists)
      : dedupedSetlists;

  const resolvedTotal = await resolveSetlistTotalForArtists(sorted, filterQuery, total, pageSize);

  return {
    artists: artistsWithImages,
    setlists: dedupedSetlists,
    filterBaseSetlists: dedupedFilterBase,
    total: resolvedTotal.total,
    totalPages: resolvedTotal.totalPages,
    page: currentPage,
  };
}

export function clearSetlistFetchCacheForTests(): void {
  setlistResponseCache.clear();
  inFlightRequests.clear();
  clearSetlistRateLimitForTests();
}
