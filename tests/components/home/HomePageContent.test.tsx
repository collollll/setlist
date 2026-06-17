import { render, screen } from "@testing-library/react";
import { useEffect } from "react";
import { describe, expect, it, vi } from "vitest";
import { HomePageContent } from "@/components/home/HomePageContent";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("@/components/search/SearchBar", () => ({
  SearchBar: () => <div data-testid="search-bar" />,
}));

vi.mock("@/components/home/PopularSetlists", () => ({
  PopularSetlists: ({
    onLoadingChange,
  }: {
    onLoadingChange?: (isLoading: boolean) => void;
  }) => {
    useEffect(() => {
      onLoadingChange?.(false);
    }, [onLoadingChange]);
    return <section data-testid="popular-setlists" />;
  },
}));

vi.mock("@/components/home/PopularArtists", () => ({
  PopularArtists: ({
    onLoadingChange,
  }: {
    onLoadingChange?: (isLoading: boolean) => void;
  }) => {
    useEffect(() => {
      onLoadingChange?.(false);
    }, [onLoadingChange]);
    return <section data-testid="popular-artists" />;
  },
}));

describe("HomePageContent", () => {
  describe("TC-MAIN-001 — 메인 페이지 섹션 순서", () => {
    it("히어로 검색, Popular Setlists, Popular Artists 순으로 배치된다", () => {
      render(<HomePageContent />);

      const home = screen.getByTestId("home-page");
      const children = Array.from(home.children).map((node) => node.getAttribute("data-testid"));

      expect(children).toEqual(["hero-search", "popular-setlists", "popular-artists"]);
    });
  });

  describe("TC-MAIN-002 — 최초 로드 시 검색 결과 미표시", () => {
    it("검색 결과 영역이 표시되지 않는다", () => {
      render(<HomePageContent />);
      expect(screen.queryByTestId("search-results")).not.toBeInTheDocument();
      expect(screen.queryByTestId("search-page")).not.toBeInTheDocument();
    });
  });
});
