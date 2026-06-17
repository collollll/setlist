import type { Setlist } from "@/types/search";

export type ArtistTabId = "stats" | "concerts";

export type ConcertSubTabId = "domestic" | "history";

export type PeriodFilterId = "all" | "1y" | "6m" | "3m";

export type ConcertStatus = "ongoing" | "upcoming" | "past";

export interface ArtistDetail {
  mbid: string;
  name: string;
  imageUrl?: string;
  genres: string[];
  nationality?: string;
  activePeriod?: string;
  bio?: string;
}

export interface SongStat {
  name: string;
  playCount: number;
  playPercent: number;
}

export interface SetlistInsights {
  averageSongs: number;
  averageEncores: number;
  mostRecentSetlist?: string;
}

export interface StatsTimings {
  summaryApiMs: number;
  detailApiMs: number;
  computeMs: number;
  totalServerMs: number;
}

export interface ArtistStatsResponse {
  songs: SongStat[];
  tours: string[];
  insights: SetlistInsights;
  analyzedSetlistCount: number;
  totalSetlistCount: number;
  timings?: StatsTimings;
}

export interface KopisConcert {
  id: string;
  title: string;
  venue: string;
  startDate: string;
  endDate: string;
  status: ConcertStatus;
}

export interface ArtistSetlistsResponse {
  setlists: Setlist[];
  page: number;
  totalPages: number;
  total: number;
}

export const ARTIST_MESSAGES = {
  loadError: "불러오는 중 오류가 발생했습니다",
  rateLimited: "setlist.fm API 요청 한도를 초과했습니다. 1~2분 후 다시 시도해주세요",
  notFound: "아티스트 정보를 찾을 수 없습니다",
  noStats: "표시할 통계가 없습니다",
  noConcerts: "표시할 공연이 없습니다",
  noDomestic: "내한 공연 정보가 없습니다",
  kopisError: "내한 공연 정보를 불러오지 못했습니다",
} as const;

export const PERIOD_FILTER_OPTIONS: { id: PeriodFilterId; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "3m", label: "최근 3개월" },
  { id: "6m", label: "최근 6개월" },
  { id: "1y", label: "최근 1년" },
];

export const CONCERTS_PAGE_SIZE = 10;
