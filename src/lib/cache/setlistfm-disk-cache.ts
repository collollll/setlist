import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const CACHE_ROOT = join(process.cwd(), ".cache", "setlistfm");

interface DiskCacheEntry<T> {
  path: string;
  savedAt: number;
  data: T;
}

function isDiskCacheEnabled(): boolean {
  return process.env.NODE_ENV !== "test" && process.env.SETLIST_DISK_CACHE !== "false";
}

function cacheFilePath(apiPath: string): string {
  const hash = createHash("sha256").update(apiPath).digest("hex");
  return join(CACHE_ROOT, `${hash}.json`);
}

export function getSetlistDiskCacheDir(): string {
  return CACHE_ROOT;
}

export async function readSetlistFmDiskCache<T>(
  apiPath: string,
): Promise<DiskCacheEntry<T> | null> {
  if (!isDiskCacheEnabled()) return null;

  try {
    const raw = await readFile(cacheFilePath(apiPath), "utf8");
    const parsed = JSON.parse(raw) as DiskCacheEntry<T>;
    if (!parsed || parsed.path !== apiPath || parsed.data === undefined) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function writeSetlistFmDiskCache(apiPath: string, data: unknown): Promise<void> {
  if (!isDiskCacheEnabled()) return;

  await mkdir(CACHE_ROOT, { recursive: true });
  const entry: DiskCacheEntry<unknown> = {
    path: apiPath,
    savedAt: Date.now(),
    data,
  };
  await writeFile(cacheFilePath(apiPath), JSON.stringify(entry, null, 2), "utf8");
}
