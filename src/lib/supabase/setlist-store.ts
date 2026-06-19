import { getSupabaseAdmin } from "@/lib/supabase/server";
import { expandSearchKeywords, hasHangul } from "@/lib/search/query-normalize";
import { resolveLatinSearchName } from "@/lib/search/cross-script";
import { filterSearchResultArtists } from "@/lib/search/artist-filter";
import { getPeriodCutoffDate } from "@/lib/artist/filters";
import { dedupeSetlistsWithDbSongs } from "@/lib/setlist/dedupe";
import { getMbidsForSearchQuery } from "@/lib/supabase/search-alias";
import type {
  SetlistFmArtist,
  SetlistFmArtistsResponse,
  SetlistFmSetlist,
  SetlistFmSetlistsResponse,
} from "@/types/setlistfm";
import type { Artist, Setlist } from "@/types/search";
import type { PeriodFilterId, SongStat, SetlistInsights } from "@/types/artist";

interface SetlistDetailSong {
  name?: string;
  tape?: boolean;
}

interface SetlistDetailSet {
  encore?: number;
  song?: SetlistDetailSong[] | SetlistDetailSong;
}

interface SetlistDetailResponse extends SetlistFmSetlist {
  sets?: {
    set?: SetlistDetailSet[] | SetlistDetailSet;
  };
}

const DB_QUERY_TIMEOUT_MS = 2_000;
const DB_FAST_TIMEOUT_MS = 1_500;

async function withTimeout<T>(promise: PromiseLike<T>, label: string, timeoutMs = DB_QUERY_TIMEOUT_MS): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timeout after ${timeoutMs}ms`)), timeoutMs);
  });
  try {
    return await Promise.race([Promise.resolve(promise), timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function assertSupabaseOk(result: { error: { message: string } | null }, label: string): void {
  if (result.error) {
    throw new Error(`${label} failed: ${result.error.message}`);
  }
}

function isUuidMbid(mbid: string): boolean {
  return /^[0-9a-f-]{36}$/i.test(mbid);
}

function normalizeMbid(mbid: string): string {
  return mbid.trim().toLowerCase();
}

function parseSetlistDate(eventDate: string): string {
  const [dd, mm, yyyy] = eventDate.split("-");
  if (!dd || !mm || !yyyy) return eventDate;
  return `${yyyy}-${mm}-${dd}`;
}

function mapArtistFromRow(row: { mbid: string; name: string; image_url?: string | null }): Artist {
  return {
    mbid: row.mbid,
    name: row.name,
    imageUrl: row.image_url?.trim() || undefined,
  };
}

function mapArtistFromSetlist(artist: SetlistFmArtist): Artist {
  const mbid = artist.mbid && isUuidMbid(artist.mbid) ? artist.mbid : `url-${encodeURIComponent(artist.url ?? artist.name)}`;
  return {
    mbid,
    name: artist.disambiguation ? `${artist.name} (${artist.disambiguation})` : artist.name,
  };
}

function mapSetlistFromSetlist(data: SetlistFmSetlist): Setlist {
  return {
    id: data.id,
    eventDate: parseSetlistDate(data.eventDate),
    artist: {
      mbid: data.artist.mbid && isUuidMbid(data.artist.mbid) ? data.artist.mbid : `url-${encodeURIComponent(data.artist.url ?? data.artist.name)}`,
      name: data.artist.name,
    },
    venue: {
      name: data.venue.name,
      city: {
        name: data.venue.city.name,
        country: {
          name: data.venue.city.country.name,
          code: data.venue.city.country.code,
        },
      },
    },
    tour: data.tour ? { name: data.tour.name } : undefined,
  };
}

function toUnixMs(): number {
  return Date.now();
}

function normalizeSetBlocks(sets: SetlistDetailResponse["sets"]): SetlistDetailSet[] {
  const raw = sets?.set;
  if (!raw) return [];
  return Array.isArray(raw) ? raw : [raw];
}

export async function upsertArtistsFromSetlist(artists: SetlistFmArtist[]): Promise<void> {
  const deduped = new Map<string, SetlistFmArtist>();
  for (const artist of artists) {
    if (typeof artist.mbid !== "string" || !isUuidMbid(artist.mbid)) continue;
    deduped.set(normalizeMbid(artist.mbid), artist);
  }
  const rows = [...deduped.values()].map((artist) => ({
    mbid: normalizeMbid(artist.mbid!),
    name: artist.name,
    disambiguation: artist.disambiguation ?? null,
    updated_at: toUnixMs(),
  }));

  if (rows.length === 0) return;
  const supabase = getSupabaseAdmin();
  const result = await withTimeout(
    supabase.from("artists").upsert(rows, { onConflict: "mbid" }),
    "artists upsert",
  );
  assertSupabaseOk(result, "artists upsert");
}

export async function getArtistImageFromDb(mbid: string): Promise<string | undefined> {
  if (!isUuidMbid(mbid)) return undefined;
  const supabase = getSupabaseAdmin();
  const result = await withTimeout(
    supabase.from("artists").select("image_url").eq("mbid", normalizeMbid(mbid)).maybeSingle(),
    "artist image lookup",
  );
  assertSupabaseOk(result, "artist image lookup");
  return result.data?.image_url?.trim() || undefined;
}

export async function upsertArtistImageInDb(
  mbid: string,
  name: string,
  imageUrl: string,
): Promise<void> {
  if (!isUuidMbid(mbid)) return;
  const supabase = getSupabaseAdmin();
  const result = await withTimeout(
    supabase.from("artists").upsert(
      {
        mbid: normalizeMbid(mbid),
        name,
        image_url: imageUrl,
        updated_at: toUnixMs(),
      },
      { onConflict: "mbid" },
    ),
    "artist image upsert",
  );
  assertSupabaseOk(result, "artist image upsert");
}

export async function upsertSetlistsFromMapped(setlists: Setlist[]): Promise<void> {
  const rows = setlists
    .filter((item) => isUuidMbid(item.artist.mbid))
    .map((item) => ({
      id: item.id,
      artist_mbid: normalizeMbid(item.artist.mbid),
      event_date: item.eventDate,
      venue_name: item.venue.name,
      city_name: item.venue.city.name,
      country_code: item.venue.city.country.code,
      country_name: item.venue.city.country.name,
      tour_name: item.tour?.name ?? null,
      updated_at: toUnixMs(),
    }));

  if (rows.length === 0) return;

  const deduped = new Map<string, (typeof rows)[number]>();
  for (const row of rows) {
    deduped.set(row.id, row);
  }

  const supabase = getSupabaseAdmin();
  const result = await withTimeout(
    supabase.from("setlists").upsert([...deduped.values()], { onConflict: "id" }),
    "setlists mapped upsert",
  );
  assertSupabaseOk(result, "setlists mapped upsert");
}

export async function getSetlistSongSignatures(
  setlistIds: string[],
): Promise<Map<string, { count: number; names: string[] }>> {
  if (setlistIds.length === 0) return new Map();

  const supabase = getSupabaseAdmin();
  const result = await withTimeout(
    supabase
      .from("setlist_songs")
      .select("setlist_id,song_name,set_index,song_order")
      .in("setlist_id", setlistIds)
      .order("set_index", { ascending: true })
      .order("song_order", { ascending: true }),
    "setlist song signatures",
  );
  assertSupabaseOk(result, "setlist song signatures");

  const map = new Map<string, { count: number; names: string[] }>();
  for (const row of result.data ?? []) {
    const current = map.get(row.setlist_id) ?? { count: 0, names: [] };
    const name = row.song_name?.trim();
    if (name) {
      current.names.push(name);
      current.count += 1;
    }
    map.set(row.setlist_id, current);
  }
  return map;
}

export async function upsertSetlistsFromSetlist(data: SetlistFmSetlist[]): Promise<void> {
  const canonical = data.filter((item) => item.artist?.mbid && isUuidMbid(item.artist.mbid));
  if (canonical.length === 0) return;

  await upsertArtistsFromSetlist(canonical.map((item) => item.artist));

  const deduped = new Map<string, SetlistFmSetlist>();
  for (const item of canonical) {
    deduped.set(item.id, item);
  }
  const rows = [...deduped.values()].map((item) => ({
    id: item.id,
    artist_mbid: normalizeMbid(item.artist.mbid!),
    event_date: parseSetlistDate(item.eventDate),
    venue_name: item.venue.name,
    city_name: item.venue.city.name,
    country_code: item.venue.city.country.code,
    country_name: item.venue.city.country.name,
    tour_name: item.tour?.name ?? null,
    updated_at: toUnixMs(),
  }));

  const supabase = getSupabaseAdmin();
  const result = await withTimeout(
    supabase.from("setlists").upsert(rows, { onConflict: "id" }),
    "setlists upsert",
  );
  assertSupabaseOk(result, "setlists upsert");
}

export async function upsertSetlistSongsFromDetail(detail: SetlistDetailResponse): Promise<void> {
  if (!detail.id || !detail.artist?.mbid || !isUuidMbid(detail.artist.mbid)) return;

  await upsertSetlistsFromSetlist([detail]);

  const setBlocks = normalizeSetBlocks(detail.sets);
  const rows: Array<{
    setlist_id: string;
    set_index: number;
    song_order: number;
    song_name: string;
    is_encore: number;
    is_tape: number;
  }> = [];

  setBlocks.forEach((setBlock, setIndex) => {
    const rawSongs = setBlock.song;
    const songs = Array.isArray(rawSongs) ? rawSongs : rawSongs ? [rawSongs] : [];
    songs.forEach((song, songIndex) => {
      if (!song?.name?.trim()) return;
      rows.push({
        setlist_id: detail.id,
        set_index: setIndex,
        song_order: songIndex,
        song_name: song.name.trim(),
        is_encore: setBlock.encore ? 1 : 0,
        is_tape: song.tape ? 1 : 0,
      });
    });
  });

  const supabase = getSupabaseAdmin();
  const deleteResult = await withTimeout(
    supabase.from("setlist_songs").delete().eq("setlist_id", detail.id),
    "setlist_songs delete",
  );
  assertSupabaseOk(deleteResult, "setlist_songs delete");
  if (rows.length > 0) {
    const insertResult = await withTimeout(
      supabase.from("setlist_songs").insert(rows),
      "setlist_songs insert",
    );
    assertSupabaseOk(insertResult, "setlist_songs insert");
  }
}

export async function persistSetlistFmResponse(path: string, payload: unknown): Promise<void> {
  const supabase = getSupabaseAdmin();
  const cacheResult = await withTimeout(
    supabase.from("api_cache").upsert(
      {
        cache_key: `setlistfm:${path}`,
        source: "setlistfm",
        json_body: JSON.stringify(payload),
        fetched_at: toUnixMs(),
        expires_at: null,
      },
      { onConflict: "cache_key" },
    ),
    "api_cache upsert",
  );
  assertSupabaseOk(cacheResult, "api_cache upsert");

  if (path.startsWith("/search/artists")) {
    const data = payload as SetlistFmArtistsResponse;
    await upsertArtistsFromSetlist(data.artist ?? []);
    return;
  }

  if (path.startsWith("/search/setlists") || /\/artist\/.+\/setlists/.test(path)) {
    const data = payload as SetlistFmSetlistsResponse;
    await upsertSetlistsFromSetlist(data.setlist ?? []);
    return;
  }

  if (path.startsWith("/setlist/")) {
    await upsertSetlistSongsFromDetail(payload as SetlistDetailResponse);
    return;
  }

  if (/^\/artist\/[0-9a-f-]{36}$/i.test(path)) {
    const artist = payload as SetlistFmArtist & { artist?: SetlistFmArtist };
    const normalized = artist.artist?.name ? artist.artist : artist;
    if (normalized?.name) {
      await upsertArtistsFromSetlist([normalized]);
    }
  }
}

export async function searchSetlistDataFromDb(query: string): Promise<{
  artists: Artist[];
  setlists: Setlist[];
}> {
  const supabase = getSupabaseAdmin();
  const keyword = `%${query}%`;

  const artistSearchResult = await withTimeout(
    supabase
      .from("artists")
      .select("mbid,name")
      .ilike("name", keyword)
      .limit(50),
    "artists search",
  );
  assertSupabaseOk(artistSearchResult, "artists search");
  const artistsRows = artistSearchResult.data;

  const artists = (artistsRows ?? []).map((row) => mapArtistFromSetlist({ mbid: row.mbid, name: row.name }));
  const mbids = artists.map((artist) => artist.mbid);

  if (mbids.length === 0) {
    return { artists, setlists: [] };
  }

  const setlistSearchResult = await withTimeout(
    supabase
      .from("setlists")
      .select("*")
      .in("artist_mbid", mbids)
      .order("event_date", { ascending: false })
      .limit(2000),
    "setlists search",
  );
  assertSupabaseOk(setlistSearchResult, "setlists search");
  const setlistRows = setlistSearchResult.data;

  const names = new Map(artists.map((artist) => [artist.mbid, artist.name]));
  const setlists: Setlist[] = (setlistRows ?? []).map((row) =>
    mapSetlistFromSetlist({
      id: row.id,
      eventDate: row.event_date,
      artist: { mbid: row.artist_mbid, name: names.get(row.artist_mbid) ?? row.artist_mbid },
      venue: {
        name: row.venue_name,
        city: {
          name: row.city_name,
          country: { name: row.country_name, code: row.country_code },
        },
      },
      tour: row.tour_name ? { name: row.tour_name } : undefined,
    }),
  );

  return { artists, setlists };
}

export async function attachArtistImagesFromDb(artists: Artist[]): Promise<Artist[]> {
  const uuidMbids = artists.filter((artist) => isUuidMbid(artist.mbid)).map((artist) => artist.mbid);
  if (uuidMbids.length === 0) return artists;

  const supabase = getSupabaseAdmin();
  try {
    const result = await withTimeout(
      supabase.from("artists").select("mbid,image_url").in("mbid", uuidMbids),
      "attach artist images",
      DB_FAST_TIMEOUT_MS,
    );
    assertSupabaseOk(result, "attach artist images");
    const imageByMbid = new Map(
      (result.data ?? []).map((row) => [row.mbid, row.image_url?.trim() || undefined]),
    );
    return artists.map((artist) => {
      const imageUrl = artist.imageUrl ?? imageByMbid.get(artist.mbid);
      return imageUrl ? { ...artist, imageUrl } : artist;
    });
  } catch {
    return artists;
  }
}

export async function searchSetlistPageFromDb(
  query: string,
  page: number,
  pageSize: number,
): Promise<{
  artists: Artist[];
  setlists: Setlist[];
  total: number;
  totalPages: number;
  page: number;
}> {
  const supabase = getSupabaseAdmin();
  const safePageSize = Math.max(1, Math.min(pageSize, 100));
  const empty = { artists: [], setlists: [], total: 0, totalPages: 1, page: 1 };

  const { artists: resolvedArtists, mbids: resolvedMbids } = await resolveArtistsAndMbidsForQuery(query, 50);
  const filterQuery = hasHangul(query) ? resolveLatinSearchName(query) : query;
  const artists = filterSearchResultArtists(resolvedArtists, filterQuery);
  const mbids = artists.length > 0 ? artists.map((artist) => artist.mbid) : resolvedMbids;

  if (mbids.length === 0) return empty;

  const from = (Math.max(1, page) - 1) * safePageSize;
  const to = from + safePageSize - 1;

  try {
    const [countResult, setlistSearchResult] = await Promise.all([
      withTimeout(
        supabase
          .from("setlists")
          .select("id", { count: "exact", head: true })
          .in("artist_mbid", mbids),
        "setlists count paged",
        DB_FAST_TIMEOUT_MS,
      ),
      withTimeout(
        supabase
          .from("setlists")
          .select("*")
          .in("artist_mbid", mbids)
          .order("event_date", { ascending: false })
          .range(from, to),
        "setlists search paged",
        DB_FAST_TIMEOUT_MS,
      ),
    ]);
    assertSupabaseOk(countResult, "setlists count paged");
    assertSupabaseOk(setlistSearchResult, "setlists search paged");

    const total = countResult.count ?? 0;
    const computedTotalPages = Math.max(1, Math.ceil(total / safePageSize));
    const resolvedPage = Math.min(Math.max(1, page), computedTotalPages);
    const setlistRows = setlistSearchResult.data;

    const names = new Map(artists.map((artist) => [artist.mbid, artist.name]));
    const setlists: Setlist[] = (setlistRows ?? []).map((row) =>
      mapSetlistFromSetlist({
        id: row.id,
        eventDate: row.event_date,
        artist: { mbid: row.artist_mbid, name: names.get(row.artist_mbid) ?? row.artist_mbid },
        venue: {
          name: row.venue_name,
          city: {
            name: row.city_name,
            country: { name: row.country_name, code: row.country_code },
          },
        },
        tour: row.tour_name ? { name: row.tour_name } : undefined,
      }),
    );

    const dedupedSetlists = await dedupeSetlistsWithDbSongs(setlists, getSetlistSongSignatures);

    return { artists, setlists: dedupedSetlists, total, totalPages: computedTotalPages, page: resolvedPage };
  } catch {
    return empty;
  }
}

async function resolveArtistsAndMbidsForQuery(
  query: string,
  limit: number,
): Promise<{ artists: Artist[]; mbids: string[] }> {
  const supabase = getSupabaseAdmin();
  let mbids = await getMbidsForSearchQuery(query);
  let artists: Artist[] = [];

  if (mbids.length > 0) {
    try {
      const byAlias = await withTimeout(
        supabase.from("artists").select("mbid,name,image_url").in("mbid", mbids).limit(limit),
        "artists by alias",
        DB_FAST_TIMEOUT_MS,
      );
      assertSupabaseOk(byAlias, "artists by alias");
      artists = (byAlias.data ?? []).map((row) => mapArtistFromRow(row));
    } catch {
      artists = [];
    }
  }

  if (artists.length === 0) {
    const keywords = expandSearchKeywords(query);
    const latin = resolveLatinSearchName(query);
    if (latin !== query) {
      for (const kw of expandSearchKeywords(latin)) {
        if (!keywords.includes(kw)) keywords.push(kw);
      }
    }
    const seen = new Set<string>();
    for (const kw of keywords) {
      try {
        const artistSearchResult = await withTimeout(
          supabase
            .from("artists")
            .select("mbid,name,image_url")
            .ilike("name", `%${kw}%`)
            .limit(limit),
          "artists search paged",
          DB_FAST_TIMEOUT_MS,
        );
        assertSupabaseOk(artistSearchResult, "artists search paged");
        for (const row of artistSearchResult.data ?? []) {
          if (seen.has(row.mbid)) continue;
          seen.add(row.mbid);
          artists.push(mapArtistFromRow(row));
        }
      } catch {
        // 다음 키워드 변형 시도
      }
    }
    mbids = artists.map((artist) => artist.mbid);
  }

  return { artists, mbids };
}

export async function searchSetlistFilterBaseFromDb(
  query: string,
  limit = 5000,
): Promise<Setlist[]> {
  const supabase = getSupabaseAdmin();
  const { artists: resolvedArtists, mbids: resolvedMbids } = await resolveArtistsAndMbidsForQuery(query, 300);
  const filterQuery = hasHangul(query) ? resolveLatinSearchName(query) : query;
  const artists = filterSearchResultArtists(resolvedArtists, filterQuery);
  const mbids = artists.length > 0 ? artists.map((artist) => artist.mbid) : resolvedMbids;
  if (mbids.length === 0) return [];

  try {
    const result = await withTimeout(
      supabase
        .from("setlists")
        .select("*")
        .in("artist_mbid", mbids)
        .order("event_date", { ascending: false })
        .limit(Math.max(1, Math.min(limit, 10000))),
      "setlists search filter base",
      DB_QUERY_TIMEOUT_MS,
    );
    assertSupabaseOk(result, "setlists search filter base");
    const rows = result.data ?? [];
    const names = new Map(artists.map((artist) => [artist.mbid, artist.name]));
    const mapped = rows.map((row) =>
      mapSetlistFromSetlist({
        id: row.id,
        eventDate: row.event_date,
        artist: { mbid: row.artist_mbid, name: names.get(row.artist_mbid) ?? row.artist_mbid },
        venue: {
          name: row.venue_name,
          city: {
            name: row.city_name,
            country: { name: row.country_name, code: row.country_code },
          },
        },
        tour: row.tour_name ? { name: row.tour_name } : undefined,
      }),
    );
    return dedupeSetlistsWithDbSongs(mapped, getSetlistSongSignatures);
  } catch {
    return [];
  }
}

function periodCutoff(period: PeriodFilterId): string | null {
  const cutoff = getPeriodCutoffDate(period);
  if (!cutoff) return null;
  return cutoff.toISOString().slice(0, 10);
}

function computeInsightsFromRows(
  rows: Array<{ setlist_id: string; event_date: string; set_index: number; is_encore: number }>,
): SetlistInsights {
  if (rows.length === 0) {
    return { averageSongs: 0, averageEncores: 0 };
  }
  const perSet = new Map<string, { songCount: number; encoreCount: number; eventDate: string }>();
  for (const row of rows) {
    const current = perSet.get(row.setlist_id) ?? {
      songCount: 0,
      encoreCount: 0,
      eventDate: row.event_date,
    };
    current.songCount += 1;
    if (row.is_encore || row.set_index > 0) current.encoreCount += 1;
    if (row.event_date > current.eventDate) current.eventDate = row.event_date;
    perSet.set(row.setlist_id, current);
  }
  const values = [...perSet.values()];
  const averageSongs = values.reduce((sum, item) => sum + item.songCount, 0) / values.length;
  const averageEncores = values.reduce((sum, item) => sum + item.encoreCount, 0) / values.length;
  const mostRecent = values.reduce((max, item) => (item.eventDate > max ? item.eventDate : max), values[0].eventDate);
  return {
    averageSongs: Number(averageSongs.toFixed(1)),
    averageEncores: Number(averageEncores.toFixed(1)),
    mostRecentSetlist: mostRecent,
  };
}

export async function getArtistStatsFromDb(
  mbid: string,
  period: PeriodFilterId,
  tour: string | null,
): Promise<{
  songs: SongStat[];
  tours: string[];
  insights: SetlistInsights;
  analyzedSetlistCount: number;
  totalSetlistCount: number;
}> {
  const supabase = getSupabaseAdmin();
  const normalizedMbid = normalizeMbid(mbid);
  const cutoff = periodCutoff(period);

  let setlistQuery = supabase
    .from("setlists")
    .select("id,event_date,tour_name")
    .eq("artist_mbid", normalizedMbid)
    .order("event_date", { ascending: false })
    .limit(5000);
  if (cutoff) setlistQuery = setlistQuery.gte("event_date", cutoff);

  const statsSetlistsResult = await withTimeout(setlistQuery, "stats setlists query");
  assertSupabaseOk(statsSetlistsResult, "stats setlists query");
  const setlists = statsSetlistsResult.data;
  const totalSetlistCount = setlists?.length ?? 0;
  if (!setlists || setlists.length === 0) {
    return {
      songs: [],
      tours: [],
      insights: { averageSongs: 0, averageEncores: 0 },
      analyzedSetlistCount: 0,
      totalSetlistCount,
    };
  }

  const tours = [...new Set(setlists.map((row) => row.tour_name).filter((name): name is string => Boolean(name)))];
  const targetSetlists = tour ? setlists.filter((row) => row.tour_name === tour) : setlists;
  const setlistIds = targetSetlists.map((row) => row.id);
  if (setlistIds.length === 0) {
    return {
      songs: [],
      tours,
      insights: { averageSongs: 0, averageEncores: 0 },
      analyzedSetlistCount: 0,
      totalSetlistCount,
    };
  }

  const statsSongsResult = await withTimeout(
    supabase
      .from("setlist_songs")
      .select("setlist_id,set_index,song_name,is_encore")
      .in("setlist_id", setlistIds)
      .limit(100000),
    "stats songs query",
  );
  assertSupabaseOk(statsSongsResult, "stats songs query");
  const songRows = statsSongsResult.data;

  if (!songRows || songRows.length === 0) {
    return {
      songs: [],
      tours,
      insights: { averageSongs: 0, averageEncores: 0 },
      analyzedSetlistCount: 0,
      totalSetlistCount,
    };
  }

  const eventDateMap = new Map(targetSetlists.map((row) => [row.id, row.event_date]));
  const enriched = songRows.map((row) => ({
    ...row,
    event_date: eventDateMap.get(row.setlist_id) ?? "1900-01-01",
  }));

  const songConcertMap = new Map<string, Set<string>>();
  for (const row of enriched) {
    const name = row.song_name?.trim();
    if (!name) continue;
    if (!songConcertMap.has(name)) {
      songConcertMap.set(name, new Set());
    }
    songConcertMap.get(name)!.add(row.setlist_id);
  }

  const totalPlays = [...songConcertMap.values()].reduce((sum, setIds) => sum + setIds.size, 0);
  const songs: SongStat[] = [...songConcertMap.entries()]
    .map(([name, setIds]) => ({
      name,
      playCount: setIds.size,
      playPercent: totalPlays > 0 ? Number(((setIds.size / totalPlays) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.playCount - a.playCount || a.name.localeCompare(b.name));

  const uniqueSetCount = new Set(enriched.map((row) => row.setlist_id)).size;
  return {
    songs,
    tours,
    insights: computeInsightsFromRows(enriched),
    analyzedSetlistCount: uniqueSetCount,
    totalSetlistCount,
  };
}

export async function getSetlistIdsMissingSongs(setlistIds: string[]): Promise<string[]> {
  if (setlistIds.length === 0) return [];
  const uniqueIds = [...new Set(setlistIds)];
  const supabase = getSupabaseAdmin();
  const existing = new Set<string>();
  const CHUNK = 80;

  for (let i = 0; i < uniqueIds.length; i += CHUNK) {
    const chunk = uniqueIds.slice(i, i + CHUNK);
    try {
      const result = await withTimeout(
        supabase.from("setlist_songs").select("setlist_id").in("setlist_id", chunk),
        "missing songs query",
      );
      assertSupabaseOk(result, "missing songs query");
      for (const row of result.data ?? []) {
        existing.add(row.setlist_id);
      }
    } catch {
      // 청크 실패 시 해당 ID는 missing으로 간주
    }
  }

  return uniqueIds.filter((id) => !existing.has(id));
}
