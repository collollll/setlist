import type { Setlist } from "@/types/search";
import type { AlbumStatGroup, SetlistSongSet } from "@/types/setlist";
import { normalizeAlbumName } from "@/lib/setlist/album-normalize";

interface RawArtistRef {
  name?: string;
}

interface RawSetlistSong {
  name?: string;
  tape?: boolean;
  info?: string;
  cover?: RawArtistRef;
  with?: RawArtistRef;
}

interface RawSet {
  name?: string;
  encore?: number;
  song?: RawSetlistSong[] | RawSetlistSong;
}

export function parseSetlistSets(sets: RawSet[]): {
  sets: SetlistSongSet[];
  flatOrder: number;
} {
  const parsedSets: SetlistSongSet[] = [];
  let playOrder = 0;
  let encoreSetCount = 0;

  for (const set of sets) {
    const rawSongs = set.song;
    const songList = Array.isArray(rawSongs) ? rawSongs : rawSongs ? [rawSongs] : [];
    const isEncore = Number(set.encore) > 0;
    const apiSetName = set.name?.trim() || undefined;

    const songs = songList
      .filter((song) => song.name?.trim())
      .map((song) => {
        const isTape = Boolean(song.tape);
        const coverArtist = song.cover?.name?.trim() || undefined;
        if (!isTape) {
          playOrder += 1;
        }

        return {
          order: isTape ? null : playOrder,
          name: song.name!.trim(),
          isTape,
          isCover: Boolean(coverArtist),
          coverArtist,
          withArtist: song.with?.name?.trim() || undefined,
          info: song.info?.trim() || undefined,
        };
      });

    if (songs.length === 0) continue;

    let setName: string | undefined;
    if (isEncore) {
      encoreSetCount += 1;
      setName = apiSetName || (encoreSetCount > 1 ? `Encore ${encoreSetCount}` : "Encore");
    } else if (apiSetName) {
      setName = apiSetName;
    }

    parsedSets.push({
      isEncore,
      setName,
      songs,
    });
  }

  return { sets: parsedSets, flatOrder: playOrder };
}

export function countPlayedSongs(sets: SetlistSongSet[]): number {
  return sets.reduce(
    (count, set) => count + set.songs.filter((song) => !song.isTape).length,
    0,
  );
}

export function computeAlbumStats(sets: SetlistSongSet[]): AlbumStatGroup[] {
  const groups = new Map<string, string[]>();
  const others: string[] = [];

  for (const set of sets) {
    for (const song of set.songs) {
      if (song.isTape) continue;
      const rawAlbum = song.albumName?.trim();
      if (!rawAlbum || song.isCover) {
        others.push(song.name);
        continue;
      }

      const album = normalizeAlbumName(rawAlbum);
      if (!album) {
        others.push(song.name);
        continue;
      }

      const list = groups.get(album) ?? [];
      list.push(song.name);
      groups.set(album, list);
    }
  }

  const stats = [...groups.entries()]
    .map(([albumName, songs]) => ({
      albumName,
      songCount: songs.length,
      songs,
    }))
    .sort((a, b) => b.songCount - a.songCount);

  if (others.length > 0) {
    stats.push({
      albumName: "Others",
      songCount: others.length,
      songs: others,
    });
  }

  return stats;
}

export function buildArtistPageHref(setlist: Setlist): string {
  return `/artist/${encodeURIComponent(setlist.artist.mbid)}?name=${encodeURIComponent(setlist.artist.name)}`;
}
