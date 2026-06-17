const SETLIST_MIN_REQUEST_INTERVAL_MS = 650;

type RateBucket = "search" | "artist" | "setlist" | "detail" | "default";

const nextSlotAt = new Map<RateBucket, number>();

function resolveBucket(path: string): RateBucket {
  if (path.startsWith("/search/")) return "search";
  if (/^\/artist\/[0-9a-f-]{36}\/setlists/.test(path)) return "artist";
  if (path.startsWith("/setlist/")) return "detail";
  if (/^\/artist\/[0-9a-f-]{36}$/i.test(path)) return "artist";
  return "default";
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function acquireSetlistRequestSlot(path: string): Promise<void> {
  const bucket = resolveBucket(path);
  const now = Date.now();
  const slot = nextSlotAt.get(bucket) ?? 0;
  const waitMs = Math.max(0, slot - now);
  if (waitMs > 0) {
    await sleep(waitMs);
  }
  nextSlotAt.set(bucket, Date.now() + SETLIST_MIN_REQUEST_INTERVAL_MS);
}

export function clearSetlistRateLimitForTests(): void {
  nextSlotAt.clear();
}
