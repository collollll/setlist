import { fetchTrackAlbumFromLastfm } from "@/api/lastfm";
import type { SetlistSongSet } from "@/types/setlist";

const ALBUM_LOOKUP_CONCURRENCY = 4;

async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  mapper: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await mapper(items[index]);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

export async function enrichSetlistAlbums(
  sets: SetlistSongSet[],
  artistName: string,
): Promise<SetlistSongSet[]> {
  const targets: Array<{ setIndex: number; songIndex: number }> = [];

  sets.forEach((set, setIndex) => {
    set.songs.forEach((song, songIndex) => {
      if (!song.isTape && !song.isCover) {
        targets.push({ setIndex, songIndex });
      }
    });
  });

  if (targets.length === 0) return sets;

  const albums = await mapWithConcurrency(targets, ALBUM_LOOKUP_CONCURRENCY, async (target) => {
    const song = sets[target.setIndex].songs[target.songIndex];
    try {
      return await fetchTrackAlbumFromLastfm(artistName, song.name);
    } catch {
      return undefined;
    }
  });

  const enrichedSets = sets.map((set) => ({
    ...set,
    songs: set.songs.map((song) => ({ ...song })),
  }));

  targets.forEach((target, index) => {
    const albumName = albums[index]?.trim();
    if (albumName) {
      enrichedSets[target.setIndex].songs[target.songIndex].albumName = albumName;
    }
  });

  return enrichedSets;
}
