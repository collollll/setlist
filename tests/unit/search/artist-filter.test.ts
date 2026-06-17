import { describe, expect, it } from "vitest";
import {
  filterSearchResultArtists,
  isCollaborationArtistName,
} from "@/lib/search/artist-filter";
import type { Artist } from "@/types/search";

describe("아티스트 검색 결과 필터", () => {
  it("피처링·콜라보 형식의 아티스트명을 제외한다", () => {
    expect(isCollaborationArtistName("Ariana Grande ft. Andy Nyman")).toBe(true);
    expect(isCollaborationArtistName("Artist feat. Someone")).toBe(true);
    expect(isCollaborationArtistName("Artist & Other")).toBe(true);
    expect(isCollaborationArtistName("Ariana Goody")).toBe(false);
  });

  it("정확히 일치하는 아티스트를 먼저, 유사 이름 아티스트만 연관 결과로 포함한다", () => {
    const artists: Artist[] = [
      { mbid: "1", name: "Ariana Grande" },
      { mbid: "2", name: "Ariana Grande ft. Andy Nyman, Courtney-Mae Briggs" },
      { mbid: "3", name: "Ariana Goody" },
      { mbid: "4", name: "Unrelated Band" },
    ];

    const filtered = filterSearchResultArtists(artists, "ariana grande");

    expect(filtered.map((artist) => artist.name)).toEqual(["Ariana Grande", "Ariana Goody"]);
  });

  it("한글 검색어는 setlist.fm 결과를 문자 비교로 다시 제거하지 않는다", () => {
    const artists: Artist[] = [
      { mbid: "1", name: "Coldplay" },
      { mbid: "2", name: "Coldplay Tribute" },
    ];

    const filtered = filterSearchResultArtists(artists, "콜드플레이");

    expect(filtered.map((artist) => artist.name)).toEqual(["Coldplay", "Coldplay Tribute"]);
  });
});
