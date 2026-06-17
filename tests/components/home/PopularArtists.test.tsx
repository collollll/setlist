import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PopularArtists } from "@/components/home/PopularArtists";
import { HOME_MESSAGES } from "@/types/home";
import { mockPopularArtists } from "../../fixtures/home-mock-data";

describe("PopularArtists", () => {
  describe("TC-MAIN-025 — 섹션 제목 표시", () => {
    it("Popular Artists 제목이 표시된다", async () => {
      render(
        <PopularArtists
          fetchPopularArtists={vi.fn().mockResolvedValue(mockPopularArtists)}
        />,
      );

      expect(screen.getByTestId("popular-artists-title")).toHaveTextContent("Popular Artists");
      await waitFor(() => {
        expect(screen.getByTestId("popular-artists-row")).toBeInTheDocument();
      });
    });
  });

  describe("TC-MAIN-028 — 카드 표시 항목", () => {
    it("원형 이미지와 아티스트명이 표시된다", async () => {
      render(
        <PopularArtists
          fetchPopularArtists={vi.fn().mockResolvedValue(mockPopularArtists)}
        />,
      );

      await waitFor(() => {
        expect(screen.getByTestId("popular-artist-image-a1")).toBeInTheDocument();
        expect(screen.getByTestId("popular-artist-name-a1")).toHaveTextContent("Radiohead");
      });
    });
  });

  describe("TC-MAIN-031 — 로딩 중 스켈레톤 UI", () => {
    it("원형 스켈레톤이 표시된다", () => {
      render(
        <PopularArtists fetchPopularArtists={() => new Promise(() => undefined)} />,
      );

      expect(screen.getByTestId("popular-artists-skeleton")).toBeInTheDocument();
    });
  });

  describe("TC-MAIN-032 — API 오류 시 메시지", () => {
    it("오류 메시지를 표시한다", async () => {
      render(
        <PopularArtists fetchPopularArtists={vi.fn().mockRejectedValue(new Error("fail"))} />,
      );

      await waitFor(() => {
        expect(screen.getByTestId("popular-artists-error")).toHaveTextContent(
          HOME_MESSAGES.loadError,
        );
      });
    });
  });

  describe("TC-MAIN-022 — 데이터 없음 처리", () => {
    it("빈 배열 시 섹션 제목을 유지하고 안내 메시지를 표시한다", async () => {
      render(<PopularArtists fetchPopularArtists={vi.fn().mockResolvedValue([])} />);

      await waitFor(() => {
        expect(screen.getByTestId("popular-artists-title")).toBeInTheDocument();
        expect(screen.getByTestId("popular-artists-empty")).toHaveTextContent(
          HOME_MESSAGES.emptyArtists,
        );
      });
    });
  });

  describe("TC-MAIN-034 — 표시 개수 제한", () => {
    it("요청한 limit 수만큼만 fetch한다", async () => {
      const fetchMock = vi.fn().mockResolvedValue(mockPopularArtists);
      render(<PopularArtists fetchPopularArtists={fetchMock} />);

      await waitFor(() => {
        expect(fetchMock).toHaveBeenCalled();
        const limit = fetchMock.mock.calls[0][0] as number;
        expect(limit).toBeGreaterThanOrEqual(1);
        expect(limit).toBeLessThanOrEqual(10);
      });
    });
  });
});
