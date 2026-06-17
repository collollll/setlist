import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearArtistImageCacheForTests,
  resolveArtistImageUrl,
} from "@/api/artist-image";
import { clearFanartTvCacheForTests } from "@/api/fanarttv";
import { clearTheAudioDbCacheForTests } from "@/api/theaudiodb";
import type { Artist } from "@/types/search";

const artist: Artist = { mbid: "a1b2c3d4-e5f6-7890-abcd-ef1234567890", name: "Coldplay" };

describe("아티스트 이미지 조회", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    clearArtistImageCacheForTests();
    clearTheAudioDbCacheForTests();
    clearFanartTvCacheForTests();
    vi.unstubAllEnvs();
  });

  it("TheAudioDB에서 이미지를 조회하고 Fanart.tv는 호출하지 않는다", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        artists: [{ strArtistThumb: "https://tadb.example/coldplay.jpg" }],
      }),
    });

    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("THEAUDIODB_API_KEY", "123");

    const imageUrl = await resolveArtistImageUrl(artist);

    expect(imageUrl).toBe("https://tadb.example/coldplay.jpg");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain("theaudiodb.com");
  });

  it("TheAudioDB에 이미지가 없으면 Fanart.tv를 조회한다", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ artists: [{ strArtist: "Coldplay" }] }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          artistthumb: [{ url: "https://fanart.example/thumb.jpg" }],
        }),
      });

    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("THEAUDIODB_API_KEY", "123");
    vi.stubEnv("FANARTTV_API_KEY", "fanart-key");

    const imageUrl = await resolveArtistImageUrl(artist);

    expect(imageUrl).toBe("https://fanart.example/thumb.jpg");
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[1][0])).toContain("fanart.tv");
  });

  it("두 소스 모두 실패하면 undefined를 반환한다", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ artists: null }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      });

    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("THEAUDIODB_API_KEY", "123");
    vi.stubEnv("FANARTTV_API_KEY", "fanart-key");

    const imageUrl = await resolveArtistImageUrl(artist);
    expect(imageUrl).toBeUndefined();
  });
});
