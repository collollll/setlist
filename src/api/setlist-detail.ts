import { MemoryCache } from "@/lib/cache/memory-cache";
import { mapSetlist, setlistFetch } from "@/api/setlist";
import { enrichSetlistAlbums } from "@/lib/setlist/album-enrichment";
import { computeAlbumStats, parseSetlistSets } from "@/lib/setlist/parse";
import type { SetlistDetailResponse } from "@/types/setlist";
import type { SetlistFmSetlist } from "@/types/setlistfm";

const detailCache = new MemoryCache<SetlistDetailResponse | null>();

interface SetlistFmSong {
  name?: string;
  tape?: boolean;
  info?: string;
  cover?: { name?: string; mbid?: string };
  with?: { name?: string; mbid?: string };
}

interface SetlistFmSetBlock {
  name?: string;
  encore?: number;
  song?: SetlistFmSong[] | SetlistFmSong;
}

interface SetlistDetailApiResponse extends SetlistFmSetlist {
  sets?: { set?: SetlistFmSetBlock[] | SetlistFmSetBlock };
  info?: string;
  startTime?: string;
  endTime?: string;
  duration?: string;
}

function normalizeSets(
  sets: SetlistDetailApiResponse["sets"],
): SetlistFmSetBlock[] {
  const raw = sets?.set;
  if (!raw) return [];
  return Array.isArray(raw) ? raw : [raw];
}

export async function fetchSetlistDetail(setlistId: string): Promise<SetlistDetailResponse | null> {
  if (detailCache.has(setlistId)) {
    return detailCache.get(setlistId) ?? null;
  }

  try {
    const data = await setlistFetch<SetlistDetailApiResponse>(`/setlist/${setlistId}`);
    if (!data.id) {
      detailCache.set(setlistId, null);
      return null;
    }

    const setBlocks = normalizeSets(data.sets);
    const { sets: parsedSets } = parseSetlistSets(setBlocks);
    const sets = await enrichSetlistAlbums(parsedSets, data.artist.name);
    const albumStats = computeAlbumStats(sets);

    const result: SetlistDetailResponse = {
      setlist: mapSetlist(data),
      sets,
      albumStats,
      info: data.info?.trim() || undefined,
      startTime: data.startTime?.trim() || undefined,
      endTime: data.endTime?.trim() || undefined,
      duration: data.duration?.trim() || undefined,
    };

    detailCache.set(setlistId, result);
    return result;
  } catch {
    detailCache.set(setlistId, null);
    return null;
  }
}

export function clearSetlistDetailCacheForTests(): void {
  detailCache.clear();
}
