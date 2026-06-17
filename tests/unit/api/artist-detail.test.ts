import { describe, expect, it } from "vitest";
import { parseSetlistFmArtistResponse } from "@/api/artist-detail";

describe("setlist.fm 아티스트 응답 파싱", () => {
  it("루트 레벨 아티스트 객체를 인식한다", () => {
    const artist = parseSetlistFmArtistResponse({
      mbid: "cc197bad-dc9c-440d-a5b5-d52ba2e14234",
      name: "Coldplay",
    });

    expect(artist?.name).toBe("Coldplay");
    expect(artist?.mbid).toBe("cc197bad-dc9c-440d-a5b5-d52ba2e14234");
  });

  it("artist 래퍼가 있을 때도 인식한다", () => {
    const artist = parseSetlistFmArtistResponse({
      artist: {
        mbid: "iu-mbid",
        name: "IU",
      },
    });

    expect(artist?.name).toBe("IU");
  });

  it("이름이 없으면 null을 반환한다", () => {
    expect(parseSetlistFmArtistResponse({ mbid: "x" })).toBeNull();
  });
});
