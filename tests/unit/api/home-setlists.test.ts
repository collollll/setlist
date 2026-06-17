import { describe, expect, it } from "vitest";
import { buildRecentSetlistsPath } from "@/api/home-setlists";

describe("home setlists API 유틸", () => {
  describe("TC-MAIN-017 — API 데이터 로드", () => {
    it("setlist.fm search/setlists 경로에 year 파라미터를 포함한다", () => {
      const path = buildRecentSetlistsPath(2024);
      expect(path).toContain("/search/setlists");
      expect(path).toContain("year=2024");
    });
  });
});
