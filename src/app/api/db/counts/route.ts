import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";

const TABLES = ["artists", "setlists", "setlist_songs", "api_cache"] as const;
const COUNT_TIMEOUT_MS = 8_000;

async function withTimeout<T>(promise: PromiseLike<T>, label: string): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timeout after ${COUNT_TIMEOUT_MS}ms`)), COUNT_TIMEOUT_MS);
  });
  try {
    return await Promise.race([Promise.resolve(promise), timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const counts: Record<string, number | null> = {};

    for (const table of TABLES) {
      const result = await withTimeout(
        supabase.from(table).select("*", { head: true, count: "exact" }),
        `${table} count`,
      );
      const { count, error } = result;
      if (error) {
        counts[table] = null;
      } else {
        counts[table] = count ?? 0;
      }
    }

    return NextResponse.json({ counts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "db counts failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
