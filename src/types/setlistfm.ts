export interface SetlistFmArtist {
  mbid?: string;
  name: string;
  sortName?: string;
  disambiguation?: string;
  url?: string;
  tmid?: number;
}

export interface SetlistFmVenue {
  name: string;
  city: {
    name: string;
    stateCode?: string;
    country: {
      name: string;
      code: string;
    };
  };
}

export interface SetlistFmSetlist {
  id: string;
  eventDate: string;
  artist: SetlistFmArtist;
  venue: SetlistFmVenue;
  tour?: { name: string };
  url?: string;
}

export interface SetlistFmArtistsResponse {
  artist?: SetlistFmArtist[];
  total?: number;
  page?: number;
  itemsPerPage?: number;
}

export interface SetlistFmSetlistsResponse {
  setlist?: SetlistFmSetlist[];
  total?: number;
  page?: number;
  itemsPerPage?: number;
}
