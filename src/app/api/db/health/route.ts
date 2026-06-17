import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";

const TABLE_CHECKS = ["artists", "setlists", "setlist_songs", "api_cache"] as const;
const HEALTH_TIMEOUT_MS = 6_000;

async function withTimeout<T>(promise: PromiseLike<T>, timeoutMs = HEALTH_TIMEOUT_MS): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`db health timeout after ${timeoutMs}ms`)), timeoutMs);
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
    const tables: Record<string, "ok" | "missing" | "error"> = {};

    for (const table of TABLE_CHECKS) {
      const { error } = await withTimeout(
        supabase.from(table).select("*", { head: true, count: "exact" }),
      );
      if (!error) {
        tables[table] = "ok";
      } else if (error.code === "PGRST205" || error.message.includes("does not exist")) {
        tables[table] = "missing";
      } else {
        tables[table] = "error";
      }
    }

    const connected = Object.values(tables).some((status) => status === "ok");
    const allOk = Object.values(tables).every((status) => status === "ok");

    return NextResponse.json({
      connected,
      ready: allOk,
      tables,
      message: allOk
        ? "Supabase 연결 및 테이블 확인 완료"
        : connected
          ? "연결됨. 일부 테이블이 없거나 접근 불가"
          : "연결 실패 또는 테이블 없음",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Supabase 연결 실패";
    return NextResponse.json({ connected: false, ready: false, error: message }, { status: 500 });
  }
}
