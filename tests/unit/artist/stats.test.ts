import { describe, expect, it } from "vitest";
import { filterSearchResultArtists } from "@/lib/search/artist-filter";
import { aggregateSongStats, mapSetlistDetailToSongDetail } from "@/lib/artist/stats";
import { filterSetlistsByPeriod, getConcertStatus } from "@/lib/artist/filters";
import type { Setlist } from "@/types/search";

const setlists: Setlist[] = [
  {
    id: "s1",
    eventDate: "2024-06-15",
    artist: { mbid: "a1", name: "Coldplay" },
    venue: { name: "Venue A", city: { name: "Seoul", country: { name: "South Korea", code: "KR" } } },
    tour: { name: "Tour A" },
  },
  {
    id: "s2",
    eventDate: "2020-01-10",
    artist: { mbid: "a1", name: "Coldplay" },
    venue: { name: "Venue B", city: { name: "London", country: { name: "UK", code: "GB" } } },
    tour: { name: "Tour B" },
  },
];

describe("아티스트 통계 유틸", () => {
  it("곡 연주 횟수와 비율을 계산한다", () => {
    const venue = {
      name: "Venue",
      city: { name: "City", country: { name: "Country", code: "CC" } },
    };
    const details = [
      mapSetlistDetailToSongDetail(
        { id: "1", eventDate: "2024-01-01", artist: { name: "A", mbid: "a" }, venue },
        [{ song: [{ name: "Yellow" }, { name: "Clocks" }] }],
      ),
      mapSetlistDetailToSongDetail(
        { id: "2", eventDate: "2024-02-01", artist: { name: "A", mbid: "a" }, venue },
        [{ song: [{ name: "Yellow" }] }],
      ),
    ];

    const stats = aggregateSongStats(details);
    expect(stats[0]).toEqual({ name: "Yellow", playCount: 2, playPercent: 67 });
    expect(stats[1]).toEqual({ name: "Clocks", playCount: 1, playPercent: 33 });
  });

  it("기간 필터를 적용한다", () => {
    const recent = new Date();
    recent.setMonth(recent.getMonth() - 2);
    const old = new Date();
    old.setFullYear(old.getFullYear() - 5);

    const dynamicSetlists: Setlist[] = [
      { ...setlists[0], id: "recent", eventDate: recent.toISOString().slice(0, 10) },
      { ...setlists[1], id: "old", eventDate: old.toISOString().slice(0, 10) },
    ];

    const filtered = filterSetlistsByPeriod(dynamicSetlists, "3m");
    expect(filtered).toHaveLength(1);
    expect(filtered[0]?.id).toBe("recent");
  });

  it("공연 상태를 구분한다", () => {
    const today = new Date();
    const iso = today.toISOString().slice(0, 10);
    expect(getConcertStatus(iso)).toBe("ongoing");
    expect(getConcertStatus("2099-01-01")).toBe("upcoming");
    expect(getConcertStatus("2001-01-01")).toBe("past");
  });
});

describe("한글 검색 아티스트 필터", () => {
  it("한글 검색어에서 setlist.fm 결과를 유지한다", () => {
    const artists = [
      { mbid: "1", name: "Coldplay" },
      { mbid: "2", name: "Coldplay Tribute" },
    ];
    expect(filterSearchResultArtists(artists, "콜드플레이").map((a) => a.name)).toEqual([
      "Coldplay",
      "Coldplay Tribute",
    ]);
  });
});
