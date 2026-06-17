/** Supabase(Postgres) 테이블 타입 — DB.md 스키마 기준 */

export interface ArtistRow {
  mbid: string;
  name: string;
  disambiguation: string | null;
  image_url: string | null;
  genres: string | null;
  bio: string | null;
  active_period: string | null;
  updated_at: number;
}

export interface SetlistRow {
  id: string;
  artist_mbid: string;
  event_date: string;
  venue_name: string;
  city_name: string;
  country_code: string;
  country_name: string;
  tour_name: string | null;
  updated_at: number;
}

export interface SetlistSongRow {
  id: number;
  setlist_id: string;
  set_index: number;
  song_order: number;
  song_name: string;
  is_encore: number;
  is_tape: number;
}

export interface ApiCacheRow {
  cache_key: string;
  source: string;
  json_body: string;
  fetched_at: number;
  expires_at: number | null;
}

export interface Database {
  public: {
    Tables: {
      artists: {
        Row: ArtistRow;
        Insert: {
          mbid: string;
          name: string;
          disambiguation?: string | null;
          image_url?: string | null;
          genres?: string | null;
          bio?: string | null;
          active_period?: string | null;
          updated_at?: number;
        };
        Update: Partial<ArtistRow>;
        Relationships: [];
      };
      setlists: {
        Row: SetlistRow;
        Insert: Omit<SetlistRow, "updated_at"> & { updated_at?: number };
        Update: Partial<SetlistRow>;
        Relationships: [];
      };
      setlist_songs: {
        Row: SetlistSongRow;
        Insert: Omit<SetlistSongRow, "id"> & { id?: number };
        Update: Partial<SetlistSongRow>;
        Relationships: [];
      };
      api_cache: {
        Row: ApiCacheRow;
        Insert: {
          cache_key: string;
          source: string;
          json_body: string;
          fetched_at?: number;
          expires_at?: number | null;
        };
        Update: Partial<ApiCacheRow>;
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
