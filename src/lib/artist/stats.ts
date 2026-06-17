import type { SetlistInsights, SongStat } from "@/types/artist";
import { getSetlistConcertTitle } from "@/lib/search";

export interface SetlistSongDetail {
  id: string;
  eventDate: string;
  eventName: string;
  songs: string[];
  encoreCount: number;
}

export function aggregateSongStats(details: SetlistSongDetail[]): SongStat[] {
  const counts = new Map<string, number>();
  let totalPlays = 0;

  for (const detail of details) {
    for (const song of detail.songs) {
      const normalized = song.trim();
      if (!normalized) continue;
      counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
      totalPlays += 1;
    }
  }

  if (totalPlays === 0) return [];

  return [...counts.entries()]
    .map(([name, playCount]) => ({
      name,
      playCount,
      playPercent: Math.round((playCount / totalPlays) * 100),
    }))
    .sort((a, b) => b.playCount - a.playCount);
}

export function computeSetlistInsights(details: SetlistSongDetail[]): SetlistInsights {
  if (details.length === 0) {
    return { averageSongs: 0, averageEncores: 0 };
  }

  const totalSongs = details.reduce((sum, detail) => sum + detail.songs.length, 0);
  const totalEncores = details.reduce((sum, detail) => sum + detail.encoreCount, 0);
  const mostRecent = [...details].sort(
    (a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime(),
  )[0];

  return {
    averageSongs: Math.round(totalSongs / details.length),
    averageEncores: Math.round((totalEncores / details.length) * 10) / 10,
    mostRecentSetlist: mostRecent
      ? `'${mostRecent.eventName}' (${mostRecent.eventDate.slice(0, 4)})`
      : undefined,
  };
}

export function mapSetlistDetailToSongDetail(
  setlist: {
    id: string;
    eventDate: string;
    artist: { name: string };
    tour?: { name: string };
    venue: { name: string; city: { name: string; country: { name: string } } };
  },
  sets: Array<{ encore?: number; song?: Array<{ name: string }> | { name: string } }>,
): SetlistSongDetail {
  const songs: string[] = [];
  let encoreCount = 0;

  for (const set of sets) {
    if (set.encore !== undefined && set.encore > 0) {
      encoreCount += 1;
    }
    const rawSongs = set.song;
    const songList = Array.isArray(rawSongs) ? rawSongs : rawSongs ? [rawSongs] : [];
    for (const song of songList) {
      if (song.name) songs.push(song.name);
    }
  }

  return {
    id: setlist.id,
    eventDate: setlist.eventDate,
    eventName: getSetlistConcertTitle(setlist),
    songs,
    encoreCount,
  };
}
