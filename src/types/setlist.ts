import type { Setlist } from "@/types/search";

export interface SetlistSongItem {
  order: number | null;
  name: string;
  isTape?: boolean;
  isCover?: boolean;
  coverArtist?: string;
  withArtist?: string;
  info?: string;
  albumName?: string;
}

export interface SetlistSongSet {
  isEncore: boolean;
  setName?: string;
  songs: SetlistSongItem[];
}

export interface AlbumStatGroup {
  albumName: string;
  songCount: number;
  songs: string[];
}

export interface SetlistDetailResponse {
  setlist: Setlist;
  sets: SetlistSongSet[];
  albumStats: AlbumStatGroup[];
  startTime?: string;
  endTime?: string;
  duration?: string;
  info?: string;
}

export const SETLIST_MESSAGES = {
  loadError: "불러오는 중 오류가 발생했습니다",
  notFound: "셋리스트 정보를 찾을 수 없습니다",
  noSongs: "셋리스트 정보가 없습니다",
  noStats: "표시할 통계가 없습니다",
} as const;
