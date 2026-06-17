import { isSetlistRateLimited } from "@/api/setlist-errors";
import { fetchArtistPopularityFromLastfm } from "@/api/lastfm";
import { MemoryCache } from "@/lib/cache/memory-cache";
import { mapSetlist, setlistFetch } from "@/api/setlist";
import { sortSetlistsByDateDesc } from "@/lib/search";
import { POPULAR_SETLISTS_MAX } from "@/types/home";
import type { Setlist } from "@/types/search";
import type { SetlistFmSetlistsResponse } from "@/types/setlistfm";

const popularSetlistsCache = new MemoryCache<Setlist[]>();
const setlistDetailFilledCache = new MemoryCache<boolean>();
const RECENT_CANDIDATE_MAX = 120;
const RECENT_LOOKBACK_DAYS = 14;
const RECENT_FALLBACK_LOOKBACK_DAYS = 21;

interface SetlistDetailResponse {
  sets?: {
    set?:
      | Array<{
          song?: Array<{ name?: string; tape?: boolean }> | { name?: string; tape?: boolean };
        }>
      | {
          song?: Array<{ name?: string; tape?: boolean }> | { name?: string; tape?: boolean };
        };
  };
}

export function buildRecentSetlistsPath(year: number, page = 1): string {
  const params = new URLSearchParams({
    year: String(year),
    p: String(page),
  });
  return `/search/setlists?${params.toString()}`;
}

function parseIsoDate(value: string): Date {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed;
}

function getRecentCutoffDate(days: number): Date {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  cutoff.setHours(0, 0, 0, 0);
  return cutoff;
}

function getArtistGroupingKey(setlist: Setlist): string {
  const mbid = setlist.artist.mbid?.trim();
  if (mbid) return `mbid:${mbid.toLowerCase()}`;
  return `name:${setlist.artist.name.trim().toLowerCase()}`;
}

function toLastFmRankScore(listeners: number, playcount: number): number {
  const safeListeners = Math.max(0, listeners);
  const safePlaycount = Math.max(0, playcount);
  return Math.log10(safePlaycount + 1) * 0.7 + Math.log10(safeListeners + 1) * 0.3;
}

async function hasFilledSetlistDetail(setlistId: string): Promise<boolean> {
  if (setlistDetailFilledCache.has(setlistId)) {
    return setlistDetailFilledCache.get(setlistId) ?? false;
  }

  try {
    const detail = await setlistFetch<SetlistDetailResponse>(`/setlist/${setlistId}`);
    const rawSets = detail.sets?.set;
    const sets = Array.isArray(rawSets) ? rawSets : rawSets ? [rawSets] : [];
    const songCount = sets.reduce((acc, setBlock) => {
      const rawSongs = setBlock.song;
      const songs = Array.isArray(rawSongs) ? rawSongs : rawSongs ? [rawSongs] : [];
      return (
        acc
        + songs.filter((song) => {
          if (song.tape) return false;
          return Boolean(song.name?.trim());
        }).length
      );
    }, 0);
    const filled = songCount > 0;
    setlistDetailFilledCache.set(setlistId, filled);
    return filled;
  } catch {
    setlistDetailFilledCache.set(setlistId, false);
    return false;
  }
}

async function fetchRecentCandidateSetlists(lookbackDays: number): Promise<Setlist[]> {
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear - 1];
  const cutoffDate = getRecentCutoffDate(lookbackDays);
  const candidates: Setlist[] = [];

  for (const year of years) {
    let page = 1;
    let total = 0;
    let itemsPerPage = 20;
    let reachedOlderRange = false;

    while (!reachedOlderRange) {
      const data = await setlistFetch<SetlistFmSetlistsResponse>(
        buildRecentSetlistsPath(year, page),
      );
      total = data.total ?? total;
      itemsPerPage = data.itemsPerPage ?? itemsPerPage;
      const pageSetlists = (data.setlist ?? []).map(mapSetlist);
      if (pageSetlists.length === 0) break;

      for (const setlist of pageSetlists) {
        const eventDate = parseIsoDate(setlist.eventDate);
        if (eventDate >= cutoffDate) {
          candidates.push(setlist);
        } else {
          reachedOlderRange = true;
          break;
        }
      }

      if (candidates.length >= RECENT_CANDIDATE_MAX) break;
      if (!total || page * itemsPerPage >= total) break;
      page += 1;
    }

    if (candidates.length >= RECENT_CANDIDATE_MAX) break;
  }

  return sortSetlistsByDateDesc(candidates).slice(0, RECENT_CANDIDATE_MAX);
}

async function filterSetlistsWithFilledDetail(setlists: Setlist[]): Promise<Setlist[]> {
  const checks = await Promise.all(
    setlists.map(async (setlist) => ({
      setlist,
      hasFilledDetail: await hasFilledSetlistDetail(setlist.id),
    })),
  );
  return checks
    .filter((item) => item.hasFilledDetail)
    .map((item) => item.setlist);
}

async function pickOneSetlistPerArtist(
  candidates: Setlist[],
  options?: { requireFilledDetail?: boolean },
): Promise<Setlist[]> {
  const requireFilledDetail = options?.requireFilledDetail ?? true;
  const grouped = new Map<string, Setlist[]>();
  for (const setlist of candidates) {
    const key = getArtistGroupingKey(setlist);
    const list = grouped.get(key);
    if (list) {
      list.push(setlist);
    } else {
      grouped.set(key, [setlist]);
    }
  }

  const selected: Setlist[] = [];
  for (const sets of grouped.values()) {
    const enriched = await Promise.all(
      sets.map(async (setlist) => ({
        setlist,
        hasFilledDetail: await hasFilledSetlistDetail(setlist.id),
      })),
    );

    // 후보 단계에서 빠진 항목이 있더라도, 곡 정보가 비어 있으면 최종 제외한다.
    const comparable = requireFilledDetail
      ? enriched.filter((item) => item.hasFilledDetail)
      : enriched;
    if (comparable.length === 0) continue;

    comparable.sort((a, b) => {
      if (a.hasFilledDetail !== b.hasFilledDetail) {
        return Number(b.hasFilledDetail) - Number(a.hasFilledDetail);
      }
      return parseIsoDate(b.setlist.eventDate).getTime() - parseIsoDate(a.setlist.eventDate).getTime();
    });

    selected.push(comparable[0].setlist);
  }

  return selected;
}

async function rankByLastFmPopularity(setlists: Setlist[]): Promise<Setlist[]> {
  const ranked = await Promise.all(
    setlists.map(async (setlist) => {
      let hasFilledDetail = false;
      try {
        hasFilledDetail = await hasFilledSetlistDetail(setlist.id);
      } catch {
        hasFilledDetail = false;
      }

      let listeners = 0;
      let playcount = 0;
      try {
        const popularity = await fetchArtistPopularityFromLastfm(setlist.artist.name);
        listeners = popularity?.listeners ?? 0;
        playcount = popularity?.playcount ?? 0;
      } catch {
        listeners = 0;
        playcount = 0;
      }

      return {
        setlist,
        hasFilledDetail,
        rankScore: toLastFmRankScore(listeners, playcount),
      };
    }),
  );

  ranked.sort((a, b) => {
    if (a.rankScore !== b.rankScore) {
      return b.rankScore - a.rankScore;
    }
    if (a.hasFilledDetail !== b.hasFilledDetail) {
      return Number(b.hasFilledDetail) - Number(a.hasFilledDetail);
    }
    return parseIsoDate(b.setlist.eventDate).getTime() - parseIsoDate(a.setlist.eventDate).getTime();
  });

  return ranked.map((item) => item.setlist);
}

export async function fetchRecentSetlists(limit = POPULAR_SETLISTS_MAX): Promise<Setlist[]> {
  const stale = popularSetlistsCache.get("recent") ?? [];
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear - 1];
  let lastError: unknown;

  for (const year of years) {
    try {
      const data = await setlistFetch<SetlistFmSetlistsResponse>(
        buildRecentSetlistsPath(year),
      );
      const setlists = (data.setlist ?? []).map(mapSetlist);
      if (setlists.length > 0) {
        const sorted = sortSetlistsByDateDesc(setlists);
        popularSetlistsCache.set("recent", sorted);
        return sorted.slice(0, limit);
      }
    } catch (error) {
      lastError = error;
      if (stale.length > 0) {
        return stale.slice(0, limit);
      }
    }
  }

  if (stale.length > 0) {
    return stale.slice(0, limit);
  }

  if (isSetlistRateLimited(lastError)) {
    throw lastError;
  }

  return [];
}

export async function fetchRecentSetlistsRanked(limit = POPULAR_SETLISTS_MAX): Promise<Setlist[]> {
  const stale = popularSetlistsCache.get("recent-ranked") ?? [];

  const runPipeline = async (
    lookbackDays: number,
    requireFilledDetail: boolean,
  ): Promise<Setlist[]> => {
    const candidates = await fetchRecentCandidateSetlists(lookbackDays);
    if (candidates.length === 0) return [];

    const baseCandidates = requireFilledDetail
      ? await filterSetlistsWithFilledDetail(candidates)
      : candidates;
    if (baseCandidates.length === 0) return [];

    const onePerArtist = await pickOneSetlistPerArtist(baseCandidates, { requireFilledDetail });
    if (onePerArtist.length === 0) return [];

    return rankByLastFmPopularity(onePerArtist);
  };

  try {
    // 1) 최근 2주 + 상세 채워진 셋리스트만
    let ranked = await runPipeline(RECENT_LOOKBACK_DAYS, true);
    // 2) 없으면 최근 3주 + 상세 채워진 셋리스트만
    if (ranked.length === 0) {
      ranked = await runPipeline(RECENT_FALLBACK_LOOKBACK_DAYS, true);
    }
    // 3) 그래도 없으면 최근 3주 + 상세 비어있는 셋리스트도 허용
    if (ranked.length === 0) {
      ranked = await runPipeline(RECENT_FALLBACK_LOOKBACK_DAYS, false);
    }
    if (ranked.length === 0) {
      return stale.slice(0, limit);
    }

    popularSetlistsCache.set("recent-ranked", ranked);
    return ranked.slice(0, limit);
  } catch (error) {
    if (stale.length > 0) {
      return stale.slice(0, limit);
    }
    if (isSetlistRateLimited(error)) {
      throw error;
    }
    return [];
  }
}

export function clearPopularSetlistsCacheForTests(): void {
  popularSetlistsCache.clear();
  setlistDetailFilledCache.clear();
}
