import { describe, expect, it } from "vitest";
import {
  buildArtistSearchPath,
  buildSetlistSearchPath,
  mapArtist,
  mapSetlist,
  parseSetlistDate,
} from "@/api/setlist";

describe("setlist.fm API 유틸", () => {
  it("검색어가 artistName 파라미터로 URL에 포함된다", () => {
    const artistPath = buildArtistSearchPath("아이유");
    const setlistPath = buildSetlistSearchPath("아이유");

    expect(artistPath).toContain("artistName=");
    expect(artistPath).toContain(encodeURIComponent("아이유"));
    expect(setlistPath).toContain("artistName=");
    expect(setlistPath).toContain(encodeURIComponent("아이유"));
  });

  it("setlist.fm 날짜 형식을 ISO 형식으로 변환한다", () => {
    expect(parseSetlistDate("15-06-2024")).toBe("2024-06-15");
  });

  it("아티스트 응답을 앱 타입으로 변환한다", () => {
    const artist = mapArtist({
      mbid: "iu-mbid",
      name: "IU",
      disambiguation: "아이유",
    });

    expect(artist.mbid).toBe("iu-mbid");
    expect(artist.name).toBe("IU (아이유)");
  });

  it("셋리스트 응답을 앱 타입으로 변환한다", () => {
    const setlist = mapSetlist({
      id: "set-1",
      eventDate: "10-03-2024",
      artist: { mbid: "iu-mbid", name: "IU" },
      venue: {
        name: "Seoul Arena",
        city: {
          name: "Seoul",
          country: { name: "South Korea", code: "KR" },
        },
      },
      tour: { name: "H.E.R. World Tour" },
    });

    expect(setlist.id).toBe("set-1");
    expect(setlist.eventDate).toBe("2024-03-10");
    expect(setlist.artist.name).toBe("IU");
    expect(setlist.venue.city.country.name).toBe("South Korea");
  });
});
