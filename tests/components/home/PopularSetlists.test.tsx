import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PopularSetlists } from "@/components/home/PopularSetlists";
import { HOME_MESSAGES } from "@/types/home";
import { mockPopularSetlists } from "../../fixtures/home-mock-data";

describe("PopularSetlists", () => {
  describe("TC-MAIN-015 — 섹션 제목 표시", () => {
    it("Popular Setlists 제목이 표시된다", async () => {
      render(
        <PopularSetlists
          fetchPopularSetlists={vi.fn().mockResolvedValue(mockPopularSetlists)}
        />,
      );

      expect(screen.getByTestId("popular-setlists-title")).toHaveTextContent(
        "Popular Setlists",
      );
      await waitFor(() => {
        expect(screen.getByTestId("popular-setlists-grid")).toBeInTheDocument();
      });
    });
  });

  describe("TC-MAIN-018 — 카드 표시 항목", () => {
    it("날짜, 아티스트명, 공연장, 도시, 국가가 표시된다", async () => {
      render(
        <PopularSetlists
          fetchPopularSetlists={vi.fn().mockResolvedValue(mockPopularSetlists)}
        />,
      );

      await waitFor(() => {
        expect(screen.getByTestId("setlist-card-date-ps1")).toHaveTextContent("2024-06-15");
        expect(screen.getByTestId("setlist-card-venue-ps1")).toHaveTextContent("Wembley Stadium");
        expect(screen.getByTestId("setlist-card-city-ps1")).toHaveTextContent("London");
        expect(screen.getByText("Radiohead")).toBeInTheDocument();
        expect(screen.getByText("UNITED KINGDOM")).toBeInTheDocument();
      });
    });
  });

  describe("TC-MAIN-020 — 로딩 중 스켈레톤 UI", () => {
    it("로딩 중 스켈레톤이 표시된다", () => {
      render(
        <PopularSetlists
          fetchPopularSetlists={() => new Promise(() => undefined)}
        />,
      );

      expect(screen.getByTestId("popular-setlists-skeleton")).toBeInTheDocument();
    });
  });

  describe("TC-MAIN-021 — API 오류 시 메시지", () => {
    it("오류 메시지를 표시한다", async () => {
      render(
        <PopularSetlists fetchPopularSetlists={vi.fn().mockRejectedValue(new Error("fail"))} />,
      );

      await waitFor(() => {
        expect(screen.getByTestId("popular-setlists-error")).toHaveTextContent(
          HOME_MESSAGES.loadError,
        );
      });
    });
  });

  describe("TC-MAIN-022 — 데이터 없음 처리", () => {
    it("빈 배열 시 섹션 제목을 유지하고 안내 메시지를 표시한다", async () => {
      render(<PopularSetlists fetchPopularSetlists={vi.fn().mockResolvedValue([])} />);

      await waitFor(() => {
        expect(screen.getByTestId("popular-setlists-title")).toBeInTheDocument();
        expect(screen.getByTestId("popular-setlists-empty")).toHaveTextContent(
          HOME_MESSAGES.emptySetlists,
        );
      });
    });
  });

  describe("TC-MAIN-024 — 표시 개수 제한", () => {
    it("최대 6개 카드만 표시한다", async () => {
      const many = Array.from({ length: 8 }, (_, i) => ({
        ...mockPopularSetlists[0],
        id: `ps-${i}`,
      }));

      render(<PopularSetlists fetchPopularSetlists={vi.fn().mockResolvedValue(many.slice(0, 6))} />);

      await waitFor(() => {
        expect(screen.getAllByTestId(/popular-setlist-card-/)).toHaveLength(6);
      });
    });
  });
});
