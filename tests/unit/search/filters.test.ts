import { describe, expect, it } from "vitest";
import {
  applySearchFilters,
  buildFilterOptions,
  createEmptyFilters,
  getFilteredSetlists,
  hasActiveFilters,
} from "@/lib/search";
import { mockSetlists } from "../../fixtures/mock-data";

describe("검색 필터 유틸", () => {
  describe("TC-SRCH-027 — 드롭다운 옵션 정렬 (결과 많은 순)", () => {
    it("필터 옵션을 공연 수가 많은 순으로 정렬한다", () => {
      const options = buildFilterOptions(mockSetlists);

      expect(options.countries[0]).toMatchObject({ value: "United Kingdom", count: 2 });
      expect(options.venues[0]).toMatchObject({ value: "Wembley Stadium", count: 2 });
    });

    it("날짜 필터 옵션은 연도 최신순으로 정렬한다", () => {
      const options = buildFilterOptions(mockSetlists);

      expect(options.dates.map((option) => option.value)).toEqual(["2024", "2023", "2022"]);
    });
  });

  describe("TC-SRCH-028 — 나라 필터 적용", () => {
    it("선택한 나라의 공연만 반환한다", () => {
      const filtered = applySearchFilters(mockSetlists, {
        country: "Japan",
        date: null,
        venue: null,
        artist: null,
      });
      expect(filtered).toHaveLength(1);
      expect(filtered[0].venue.city.country.name).toBe("Japan");
    });
  });

  describe("TC-SRCH-029 — 날짜 필터 적용", () => {
    it("선택한 연도의 공연만 반환한다", () => {
      const filtered = applySearchFilters(mockSetlists, {
        country: null,
        date: "2024",
        venue: null,
        artist: null,
      });
      expect(filtered).toHaveLength(2);
      expect(filtered.every((s) => s.eventDate.startsWith("2024"))).toBe(true);
    });
  });

  describe("TC-SRCH-030 — 공연장 필터 적용", () => {
    it("선택한 공연장의 공연만 반환한다", () => {
      const filtered = applySearchFilters(mockSetlists, {
        country: null,
        date: null,
        venue: "Tokyo Dome",
        artist: null,
      });
      expect(filtered).toHaveLength(1);
      expect(filtered[0].venue.name).toBe("Tokyo Dome");
    });
  });

  describe("TC-SRCH-031 — 복수 필터 동시 적용", () => {
    it("나라·날짜·공연장 조건을 모두 만족하는 공연만 반환한다", () => {
      const filtered = applySearchFilters(mockSetlists, {
        country: "United Kingdom",
        date: "2024",
        venue: "Wembley Stadium",
        artist: null,
      });
      expect(filtered).toHaveLength(2);
    });
  });

  describe("TC-SRCH-032 — 필터 적용 후 결과 없음", () => {
    it("조건에 맞는 공연이 없으면 빈 배열을 반환한다", () => {
      const filtered = applySearchFilters(mockSetlists, {
        country: "Japan",
        date: "2024",
        venue: null,
        artist: null,
      });
      expect(filtered).toHaveLength(0);
    });
  });

  describe("TC-SRCH-033 — 필터 초기화", () => {
    it("빈 필터는 활성 필터가 없다", () => {
      const empty = createEmptyFilters();
      expect(hasActiveFilters(empty)).toBe(false);
      expect(getFilteredSetlists(mockSetlists, empty)).toHaveLength(mockSetlists.length);
    });
  });

  describe("TC-SRCH-035 — 필터 옵션은 현재 검색 결과 기준", () => {
    it("검색 결과가 바뀌면 필터 옵션도 달라진다", () => {
      const optionsA = buildFilterOptions(mockSetlists);
      const japanOnly = mockSetlists.filter((s) => s.venue.city.country.name === "Japan");
      const optionsB = buildFilterOptions(japanOnly);

      expect(optionsA.countries.map((c) => c.value)).toContain("United Kingdom");
      expect(optionsB.countries.map((c) => c.value)).not.toContain("United Kingdom");
      expect(optionsB.countries[0].value).toBe("Japan");
    });
  });

  describe("빈 필터 값 라벨", () => {
    it("나라·공연장 정보가 없으면 정보없음으로 표시한다", () => {
      const setlistsWithMissing = [
        {
          ...mockSetlists[0],
          venue: {
            ...mockSetlists[0].venue,
            name: "  ",
            city: {
              ...mockSetlists[0].venue.city,
              country: { name: "", code: "" },
            },
          },
        },
      ];

      const options = buildFilterOptions(setlistsWithMissing);
      expect(options.countries[0]).toMatchObject({ value: "", label: "정보없음", count: 1 });
      expect(options.venues[0]).toMatchObject({ value: "", label: "정보없음", count: 1 });
    });

    it("정보없음 필터를 적용하면 해당 공연만 반환한다", () => {
      const setlistsWithMissing = [
        {
          ...mockSetlists[0],
          venue: {
            ...mockSetlists[0].venue,
            city: {
              ...mockSetlists[0].venue.city,
              country: { name: "", code: "" },
            },
          },
        },
        mockSetlists[1],
      ];

      const filtered = applySearchFilters(setlistsWithMissing, {
        country: "",
        date: null,
        venue: null,
        artist: null,
      });

      expect(filtered).toHaveLength(1);
      expect(filtered[0].id).toBe(mockSetlists[0].id);
    });
  });
});
