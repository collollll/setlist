import { describe, expect, it } from "vitest";
import {
  isValidSearchQuery,
  limitAutocompleteResults,
  normalizeSearchQuery,
  shouldFetchAutocomplete,
  sortArtistsByQueryRelevance,
  sortSetlistsByDateDesc,
} from "@/lib/search";
import { mockArtists } from "../../fixtures/mock-data";
import { AUTOCOMPLETE_MAX_ITEMS, AUTOCOMPLETE_MIN_LENGTH } from "@/types/search";
import { mockSetlists } from "../../fixtures/mock-data";

describe("기본 검색 유틸", () => {
  describe("TC-SRCH-002 — 1글자 입력 시 자동완성 미표시", () => {
    it("1글자는 자동완성 API 호출 조건을 만족하지 않는다", () => {
      expect(shouldFetchAutocomplete("B")).toBe(false);
    });
  });

  describe("TC-SRCH-003 — 2글자 이상 입력 시 자동완성 표시", () => {
    it("2글자 이상이면 자동완성 API 호출 조건을 만족한다", () => {
      expect(shouldFetchAutocomplete("BT")).toBe(true);
      expect(shouldFetchAutocomplete("BTS")).toBe(true);
    });

    it(`최소 길이 상수는 ${AUTOCOMPLETE_MIN_LENGTH}`, () => {
      expect(AUTOCOMPLETE_MIN_LENGTH).toBe(2);
    });
  });

  describe("TC-SRCH-004 — 자동완성 최대 5개 제한", () => {
    it("자동완성 결과를 최대 5개로 제한한다", () => {
      const items = Array.from({ length: 10 }, (_, i) => ({ id: i }));
      expect(limitAutocompleteResults(items)).toHaveLength(AUTOCOMPLETE_MAX_ITEMS);
      expect(AUTOCOMPLETE_MAX_ITEMS).toBe(5);
    });
  });

  describe("TC-SRCH-009 — 빈 문자열 검색", () => {
    it("빈 문자열은 유효한 검색어가 아니다", () => {
      expect(isValidSearchQuery("")).toBe(false);
      expect(normalizeSearchQuery("")).toBe("");
    });
  });

  describe("TC-SRCH-010 — 공백만 입력한 검색", () => {
    it("공백만 입력하면 trim 후 빈 문자열로 처리한다", () => {
      expect(normalizeSearchQuery("   ")).toBe("");
      expect(isValidSearchQuery("   ")).toBe(false);
    });
  });

  describe("자동완성 연관도 정렬", () => {
    it("입력값으로 시작하는 항목을 먼저, 포함하는 항목을 그다음에 정렬한다", () => {
      const sorted = sortArtistsByQueryRelevance(mockArtists, "co");

      expect(sorted.map((artist) => artist.name)).toEqual(["Coldplay", "Cold"]);
    });

    it("같은 접두어 조건에서는 셋리스트 수가 많은 아티스트를 먼저 정렬한다", () => {
      const artists = [
        { mbid: "a", name: "Ariana Abel" },
        { mbid: "b", name: "Ariana Grande" },
      ];
      const setlistCounts = new Map([
        ["a", 10],
        ["b", 500],
      ]);

      const sorted = sortArtistsByQueryRelevance(artists, "ariana", setlistCounts);

      expect(sorted.map((artist) => artist.name)).toEqual(["Ariana Grande", "Ariana Abel"]);
    });
  });

  describe("TC-SRCH-019 — 공연 목록 기본 정렬 (최신순)", () => {
    it("공연 목록을 날짜 기준 최신순으로 정렬한다", () => {
      const sorted = sortSetlistsByDateDesc(mockSetlists);
      const dates = sorted.map((s) => s.eventDate);
      expect(dates).toEqual(["2024-06-15", "2024-01-05", "2023-03-10", "2022-11-20"]);
    });
  });
});
