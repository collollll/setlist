export const SITE_NAME = "On Stage";

export const NAV_ITEMS = [
  { id: "setlists", label: "SETLISTS", href: "/setlists" },
  { id: "artists", label: "ARTISTS", href: "/artists" },
  { id: "statistics", label: "STATISTICS", href: "/statistics" },
] as const;

export type NavItemId = (typeof NAV_ITEMS)[number]["id"];

export const EXTERNAL_LINKS = {
  setlistFm: "https://www.setlist.fm/",
} as const;

export const POPULAR_SETLISTS_MAX = 6;
export const POPULAR_ARTISTS_MAX = 10;

export const HOME_MESSAGES = {
  loadError: "불러오는 중 오류가 발생했습니다",
  rateLimited: "setlist.fm API 요청 한도를 초과했습니다. 1~2분 후 다시 시도해주세요",
  emptySetlists: "표시할 셋리스트가 없습니다",
  emptyArtists: "표시할 아티스트가 없습니다",
  comingSoon: "구현 예정",
  heroTitle: "Find your next concert memory",
  heroTitleLead: "Find your next",
  heroTitleAccent: "concert memory.",
} as const;

export interface PopularSetlistCard {
  id: string;
  eventDate: string;
  artistName: string;
  venueName: string;
  cityName: string;
  countryName: string;
  imageUrl?: string;
}

export interface PopularArtistCard {
  mbid: string;
  name: string;
  imageUrl?: string;
}
