import {
  aggregateSongStats,
  computeSetlistInsights,
  mapSetlistDetailToSongDetail,
} from "@/lib/artist/stats";
import {
  filterSetlistsByTour,
  getUniqueTours,
} from "@/lib/artist/filters";
import { fetchArtistSetlistSummariesForStats, fetchSetlistSongDetail } from "@/api/artist-setlists";
import {
  getArtistStatsFromDb,
  getSetlistIdsMissingSongs,
  upsertSetlistsFromMapped,
} from "@/lib/supabase/setlist-store";
import type { ArtistStatsResponse, PeriodFilterId } from "@/types/artist";

const DETAIL_CONCURRENCY = 4;
const MAX_DETAIL_FETCH_PER_PERIOD: Record<PeriodFilterId, number> = {
  "3m": 12,
  "6m": 18,
  "1y": 24,
  all: 40,
};

async function fetchDetailsWithConcurrency(setlistIds: string[]) {
  const results: Array<Awaited<ReturnType<typeof fetchSetlistSongDetail>> | null> = [];
  let index = 0;

  async function worker() {
    while (index < setlistIds.length) {
      const current = index;
      index += 1;
      try {
        results[current] = await fetchSetlistSongDetail(setlistIds[current]);
      } catch {
        results[current] = null;
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(DETAIL_CONCURRENCY, setlistIds.length) }, () => worker()),
  );

  return results.filter((item): item is NonNullable<typeof item> => item !== null);
}

export async function fetchArtistStats(
  mbid: string,
  period: PeriodFilterId,
  tour: string | null,
): Promise<ArtistStatsResponse> {
  const totalStart = performance.now();
  const normalizedTour = tour === "" ? null : tour;

  const summaryStart = performance.now();
  const { summaries, apiTotal } = await fetchArtistSetlistSummariesForStats(mbid, period);
  const summaryApiMs = performance.now() - summaryStart;
  const tours = getUniqueTours(summaries);
  const filtered = filterSetlistsByTour(summaries, normalizedTour);
  const totalSetlistCount = normalizedTour ? filtered.length : Math.max(apiTotal, filtered.length);

  try {
    await upsertSetlistsFromMapped(filtered);
  } catch {
    // 요약 upsert 실패해도 상세 수집은 계속
  }

  const dbStart = performance.now();
  const fromDb = await getArtistStatsFromDb(mbid, period, normalizedTour);
  const dbMs = performance.now() - dbStart;

  const hasCompleteDbCoverage =
    totalSetlistCount > 0 && fromDb.analyzedSetlistCount >= totalSetlistCount;

  if (hasCompleteDbCoverage) {
    return {
      songs: fromDb.songs,
      tours: fromDb.tours.length > 0 ? fromDb.tours : tours,
      insights: fromDb.insights,
      analyzedSetlistCount: fromDb.analyzedSetlistCount,
      totalSetlistCount,
      timings: {
        summaryApiMs: Math.round(summaryApiMs + dbMs),
        detailApiMs: 0,
        computeMs: 0,
        totalServerMs: Math.round(performance.now() - totalStart),
      },
    };
  }

  const detailStart = performance.now();
  const missingSetlistIds = await getSetlistIdsMissingSongs(filtered.map((setlist) => setlist.id));
  const limitedMissingSetlistIds = missingSetlistIds.slice(0, MAX_DETAIL_FETCH_PER_PERIOD[period]);
  const details = await fetchDetailsWithConcurrency(limitedMissingSetlistIds);
  const detailApiMs = performance.now() - detailStart;

  const refreshed = await getArtistStatsFromDb(mbid, period, normalizedTour);
  if (refreshed.analyzedSetlistCount > 0 || refreshed.songs.length > 0) {
    return {
      songs: refreshed.songs,
      tours: refreshed.tours.length > 0 ? refreshed.tours : tours,
      insights: refreshed.insights,
      analyzedSetlistCount: refreshed.analyzedSetlistCount,
      totalSetlistCount,
      timings: {
        summaryApiMs: Math.round(summaryApiMs),
        detailApiMs: Math.round(detailApiMs),
        computeMs: 0,
        totalServerMs: Math.round(performance.now() - totalStart),
      },
    };
  }

  const computeStart = performance.now();
  const songDetails = details.map((detail) => mapSetlistDetailToSongDetail(detail.setlist, detail.sets));
  const songs = aggregateSongStats(songDetails);
  const insights = computeSetlistInsights(songDetails);
  const computeMs = performance.now() - computeStart;

  return {
    songs,
    tours,
    insights,
    analyzedSetlistCount: songDetails.length,
    totalSetlistCount,
    timings: {
      summaryApiMs: Math.round(summaryApiMs),
      detailApiMs: Math.round(detailApiMs),
      computeMs: Math.round(computeMs),
      totalServerMs: Math.round(performance.now() - totalStart),
    },
  };
}
