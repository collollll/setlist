/** Supabase 환경 변수 (서버 전용) */

function readEnv(...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = process.env[key]?.trim();
    if (value) return value;
  }
  return undefined;
}

/** /rest/v1/ 접미사가 있으면 제거 */
export function normalizeSupabaseUrl(url: string): string {
  return url.replace(/\/+$/, "").replace(/\/rest\/v1$/i, "");
}

export function getSupabaseUrl(): string {
  const url = readEnv("SUPABASE_URL", "PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL");
  if (!url) {
    throw new Error("SUPABASE_URL (또는 PUBLIC_SUPABASE_URL)이 설정되지 않았습니다.");
  }
  return normalizeSupabaseUrl(url);
}

export function getSupabaseAnonKey(): string {
  const key = readEnv(
    "SUPABASE_ANON_KEY",
    "PUBLIC_SUPABASE_ANON_KEY",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  );
  if (!key) {
    throw new Error("SUPABASE_ANON_KEY (또는 PUBLIC_SUPABASE_ANON_KEY)이 설정되지 않았습니다.");
  }
  return key;
}

export function getSupabaseServiceRoleKey(): string {
  const key = readEnv("SUPABASE_SERVICE_ROLE_KEY", "PUBLIC_SUPABASE_SERVICE_ROLE_KEY");
  if (!key) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY (또는 PUBLIC_SUPABASE_SERVICE_ROLE_KEY)이 설정되지 않았습니다.",
    );
  }
  return key;
}
