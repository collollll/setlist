import { buildSetlistSearchPath, setlistFetch } from "@/api/setlist";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { normalizeSearchKey } from "@/lib/search/query-normalize";
import type { SetlistFmSetlistsResponse } from "@/types/setlistfm";

const PAGES_PER_RUN = 5;
const INGEST_STATE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

interface IngestState {
  nextPage: number;
  totalPages: number;
  updated_at: number;
}

function ingestKey(query: string): string {
  return `ingest:search:${normalizeSearchKey(query)}`;
}

async function readIngestState(query: string): Promise<IngestState | null> {
  const supabase = getSupabaseAdmin();
  try {
    const result = await supabase
      .from("api_cache")
      .select("json_body")
      .eq("cache_key", ingestKey(query))
      .maybeSingle();
    if (result.error) return null;
    const row = result.data as { json_body?: string } | null;
    if (!row?.json_body) return null;
    return JSON.parse(row.json_body) as IngestState;
  } catch {
    return null;
  }
}

async function writeIngestState(query: string, state: IngestState): Promise<void> {
  const supabase = getSupabaseAdmin();
  try {
    await supabase.from("api_cache").upsert(
      {
        cache_key: ingestKey(query),
        source: "ingest",
        json_body: JSON.stringify(state),
        fetched_at: Date.now(),
        expires_at: Date.now() + INGEST_STATE_TTL_MS,
      },
      { onConflict: "cache_key" },
    );
  } catch {
    // 상태 저장 실패는 무시
  }
}

/** 응답 후 백그라운드로 나머지 페이지를 N페이지씩 수집 (resume 지원) */
export function scheduleSearchSetlistIngest(
  artistName: string,
  totalPages: number,
  currentPage: number,
): void {
  if (totalPages <= 1 || currentPage >= totalPages) return;

  void (async () => {
    try {
      const existing = await readIngestState(artistName);
      let nextPage = existing?.nextPage ?? 2;
      if (nextPage <= currentPage) nextPage = currentPage + 1;
      if (nextPage > totalPages) return;

      const endPage = Math.min(totalPages, nextPage + PAGES_PER_RUN - 1);
      for (let page = nextPage; page <= endPage; page += 1) {
        try {
          await setlistFetch<SetlistFmSetlistsResponse>(
            buildSetlistSearchPath(artistName, page),
            { allowDummyFallback: false },
          );
        } catch {
          break;
        }
      }

      await writeIngestState(artistName, {
        nextPage: endPage + 1,
        totalPages,
        updated_at: Date.now(),
      });

      if (endPage + 1 <= totalPages) {
        scheduleSearchSetlistIngest(artistName, totalPages, endPage);
      }
    } catch (error) {
      console.error("[setlist-ingest] background failed:", error);
    }
  })();
}
