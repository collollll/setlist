export interface Artist {
  mbid: string;
  name: string;
  imageUrl?: string;
}

export interface Venue {
  name: string;
  city: {
    name: string;
    stateCode?: string;
    country: { name: string; code: string };
  };
}

export interface Setlist {
  id: string;
  eventDate: string;
  artist: { mbid: string; name: string };
  venue: Venue;
  tour?: { name: string };
}

export interface SearchSetlistsPage {
  artists: Artist[];
  setlists: Setlist[];
  filterBaseSetlists?: Setlist[];
  total: number;
  totalPages: number;
  page: number;
}

export interface SearchFilters {
  country: string | null;
  date: string | null;
  venue: string | null;
  artist: string | null;
}

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export interface FilterOptions {
  countries: FilterOption[];
  dates: FilterOption[];
  venues: FilterOption[];
  artists: FilterOption[];
}

export const SEARCH_MESSAGES = {
  emptyQuery: "검색어를 입력해주세요",
  noResults: "검색 결과가 없습니다",
  apiError: "일시적인 오류가 발생했습니다. 다시 시도해주세요",
  rateLimited: "setlist.fm API 요청 한도를 초과했습니다. 1~2분 후 다시 시도해주세요",
} as const;

export const AUTOCOMPLETE_MIN_LENGTH = 1;
export const AUTOCOMPLETE_MAX_ITEMS = 5;
export const AUTOCOMPLETE_DEBOUNCE_MS = 350;
export const SEARCH_MAX_ARTISTS = 7;
