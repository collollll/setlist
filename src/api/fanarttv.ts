import { MemoryCache } from "@/lib/cache/memory-cache";

const FANART_API_BASE = "https://webservice.fanart.tv/v3/music";

const imageCache = new MemoryCache<string | undefined>();

interface FanartImageItem {
  url?: string;
}

interface FanartArtistResponse {
  artistthumb?: FanartImageItem[];
  artistbackground?: FanartImageItem[];
  hdmusiclogo?: FanartImageItem[];
  musiclogo?: FanartImageItem[];
}

function getApiKey(): string | undefined {
  return process.env.FANARTTV_API_KEY;
}

function isUuidMbid(mbid: string): boolean {
  return /^[0-9a-f-]{36}$/i.test(mbid);
}

function pickFanartImageUrl(data: FanartArtistResponse): string | undefined {
  const thumb = data.artistthumb?.find((item) => item.url?.trim())?.url;
  if (thumb) return thumb;

  const background = data.artistbackground?.find((item) => item.url?.trim())?.url;
  if (background) return background;

  const logo =
    data.hdmusiclogo?.find((item) => item.url?.trim())?.url ??
    data.musiclogo?.find((item) => item.url?.trim())?.url;
  return logo;
}

export async function fetchArtistImageFromFanartTv(mbid: string): Promise<string | undefined> {
  if (!isUuidMbid(mbid)) return undefined;

  const cacheKey = mbid.toLowerCase();
  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey);
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    imageCache.set(cacheKey, undefined);
    return undefined;
  }

  try {
    const res = await fetch(`${FANART_API_BASE}/${mbid}?api_key=${apiKey}`);
    if (!res.ok) {
      imageCache.set(cacheKey, undefined);
      return undefined;
    }

    const data = (await res.json()) as FanartArtistResponse;
    const imageUrl = pickFanartImageUrl(data);
    imageCache.set(cacheKey, imageUrl);
    return imageUrl;
  } catch {
    imageCache.set(cacheKey, undefined);
    return undefined;
  }
}

export function clearFanartTvCacheForTests(): void {
  imageCache.clear();
}
