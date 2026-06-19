import { stripArtistDisambiguation } from "@/lib/artist-name";
import { getKopisConcertsFromDb, saveKopisConcertsToDb } from "@/lib/supabase/kopis-store";
import type { ConcertStatus, KopisConcert } from "@/types/artist";

const KOPIS_API_BASE = "https://www.kopis.or.kr/openApi/restful/pblprfr";
const KOPIS_SEARCH_START_DATE = "20000101";
const KOPIS_POPULAR_MUSIC_GENRE = "대중음악";

function getKopisApiKey(): string | undefined {
  return process.env.KOPIS_API_KEY;
}

function formatKopisDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

function getKopisSearchEndDate(): string {
  const end = new Date();
  end.setFullYear(end.getFullYear() + 2);
  return formatKopisDate(end);
}

function decodeXmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function extractTagValues(xml: string, tag: string): string[] {
  const pattern = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "g");
  const values: string[] = [];
  let match = pattern.exec(xml);
  while (match) {
    const value = decodeXmlEntities(
      match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim(),
    );
    if (value) values.push(value);
    match = pattern.exec(xml);
  }
  return values;
}

function isKopisErrorResponse(xml: string): boolean {
  const returnCode = xml.match(/<returncode>([^<]+)<\/returncode>/)?.[1];
  if (returnCode && returnCode !== "00") return true;
  return xml.includes("<errmsg>") && !xml.includes("<mt20id>");
}

function getKopisConcertStatus(startDate: string, endDate: string): ConcertStatus {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(startDate);
  const end = new Date(endDate || startDate);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  if (today >= start && today <= end) return "ongoing";
  if (today < start) return "upcoming";
  return "past";
}

function parseKopisDate(value: string): string {
  return value.replace(/\./g, "-");
}

export function isPopularMusicGenre(genre: string): boolean {
  const normalized = genre.trim();
  return normalized === KOPIS_POPULAR_MUSIC_GENRE || normalized.includes("대중");
}

export function parseKopisXml(xml: string): KopisConcert[] {
  const ids = extractTagValues(xml, "mt20id");
  const titles = extractTagValues(xml, "prfnm");
  const venues = extractTagValues(xml, "fcltynm");
  const starts = extractTagValues(xml, "prfpdfrom");
  const ends = extractTagValues(xml, "prfpdto");
  const genres = extractTagValues(xml, "genrenm");

  const count = Math.min(ids.length, titles.length);
  const concerts: KopisConcert[] = [];

  for (let i = 0; i < count; i += 1) {
    const genre = genres[i] ?? "";
    if (genres.length > 0 && !isPopularMusicGenre(genre)) continue;

    const startDate = parseKopisDate(starts[i] ?? "");
    const endDate = parseKopisDate(ends[i] ?? startDate);
    concerts.push({
      id: ids[i] ?? `kopis-${i}`,
      title: titles[i] ?? "",
      venue: venues[i] ?? "",
      startDate,
      endDate,
      status: getKopisConcertStatus(startDate, endDate),
    });
  }

  return concerts;
}

function sortKopisConcerts(concerts: KopisConcert[]): KopisConcert[] {
  const order: Record<ConcertStatus, number> = { ongoing: 0, upcoming: 1, past: 2 };
  return [...concerts].sort((a, b) => {
    const statusDiff = order[a.status] - order[b.status];
    if (statusDiff !== 0) return statusDiff;
    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
  });
}

function filterConcertsByArtistName(concerts: KopisConcert[], artistName: string): KopisConcert[] {
  const needle = stripArtistDisambiguation(artistName).toLowerCase();
  if (!needle) return concerts;

  return concerts.filter((concert) => concert.title.toLowerCase().includes(needle));
}

export async function fetchKopisConcerts(artistName: string): Promise<KopisConcert[]> {
  try {
    const cached = await getKopisConcertsFromDb(artistName);
    if (cached !== null) {
      return sortKopisConcerts(filterConcertsByArtistName(cached, artistName));
    }
  } catch (error) {
    console.error("[kopis-db] cache read failed:", error);
  }

  const concerts = await fetchKopisConcertsFromApi(artistName);

  void saveKopisConcertsToDb(artistName, concerts).catch((error) => {
    console.error("[kopis-db] cache write failed:", error);
  });

  return concerts;
}

async function fetchKopisConcertsFromApi(artistName: string): Promise<KopisConcert[]> {
  const apiKey = getKopisApiKey();
  if (!apiKey) {
    throw new Error("KOPIS_API_KEY is not configured");
  }

  const searchName = stripArtistDisambiguation(artistName);
  const params = new URLSearchParams({
    service: apiKey,
    stdate: KOPIS_SEARCH_START_DATE,
    eddate: getKopisSearchEndDate(),
    shprfnm: searchName,
    cpage: "1",
    rows: "100",
  });

  const res = await fetch(`${KOPIS_API_BASE}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`KOPIS API error: ${res.status}`);
  }

  const xml = await res.text();
  if (isKopisErrorResponse(xml)) {
    const message = xml.match(/<errmsg>([^<]+)<\/errmsg>/)?.[1] ?? "KOPIS API error";
    throw new Error(message);
  }

  return sortKopisConcerts(filterConcertsByArtistName(parseKopisXml(xml), searchName));
}
