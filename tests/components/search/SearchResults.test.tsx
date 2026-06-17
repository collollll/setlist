import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchResults } from "@/components/search/SearchResults";
import { SEARCH_MESSAGES } from "@/types/search";
import { mockArtists, mockSetlists } from "../../fixtures/mock-data";

describe("SearchResults — 검색 결과 화면", () => {
  describe("TC-SRCH-008 — 검색 결과 없음 메시지", () => {
    it("결과가 없으면 안내 메시지만 표시한다", () => {
      render(<SearchResults artists={[]} setlists={[]} />);

      expect(screen.getByTestId("search-no-results")).toHaveTextContent(
        SEARCH_MESSAGES.noResults,
      );
      expect(screen.queryByTestId("artist-buttons")).not.toBeInTheDocument();
      expect(screen.queryByTestId("search-filters")).not.toBeInTheDocument();
      expect(screen.queryByTestId("setlist-list")).not.toBeInTheDocument();
    });
  });

  describe("TC-SRCH-012 — 검색 API 오류 처리", () => {
    it("API 오류 시 오류 메시지를 표시한다", () => {
      render(
        <SearchResults
          artists={[]}
          setlists={[]}
          error={SEARCH_MESSAGES.apiError}
        />,
      );

      expect(screen.getByTestId("search-error")).toHaveTextContent(
        SEARCH_MESSAGES.apiError,
      );
    });
  });

  describe("TC-SRCH-013 — 아티스트 이미지 버튼 영역 표시", () => {
    it("아티스트 이미지 버튼과 아티스트명이 표시된다", () => {
      const artists = mockArtists.slice(0, 2);
      render(<SearchResults artists={artists} setlists={mockSetlists} />);

      expect(screen.getByTestId("artist-buttons")).toBeInTheDocument();
      expect(screen.getByTestId("artist-name-a1")).toHaveTextContent("Coldplay");
      expect(screen.getByTestId("artist-image-a1")).toHaveAttribute(
        "src",
        "https://example.com/coldplay.jpg",
      );
    });
  });

  describe("검색 결과 수 표시", () => {
    it("전체 공연·아티스트 수를 표시한다", () => {
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      expect(screen.getByTestId("search-result-count")).toHaveTextContent(
        `총 ${mockSetlists.length}건 · 아티스트 1명`,
      );
    });

    it("필터 적용 시 표시/전체 공연 수를 함께 표시한다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-Japan"));

      expect(screen.getByTestId("search-result-count")).toHaveTextContent("총 1건");
    });
  });

  describe("TC-SRCH-015 — 이미지 없을 때 placeholder 표시", () => {
    it("이미지가 없으면 placeholder를 표시한다", () => {
      const artists = [{ mbid: "no-img", name: "No Image Artist" }];
      render(<SearchResults artists={artists} setlists={mockSetlists} />);

      expect(screen.getByTestId("artist-image-no-img")).toHaveAttribute(
        "src",
        "/images/artist-placeholder.svg",
      );
      expect(screen.getByTestId("artist-button-no-img")).toBeInTheDocument();
    });
  });

  describe("TC-SRCH-016 — 유사 이름 아티스트 함께 표시", () => {
    it("유사 이름의 아티스트가 여러 개 표시된다", () => {
      const artists = mockArtists.filter((a) => a.name.includes("Beatles"));
      render(<SearchResults artists={artists} setlists={mockSetlists} />);

      expect(screen.getByTestId("artist-name-a3")).toHaveTextContent("The Beatles");
      expect(screen.getByTestId("artist-name-a4")).toHaveTextContent("Beatles Tribute");
    });
  });

  describe("TC-SRCH-017 — 아티스트 이미지 버튼 클릭 시 페이지 이동", () => {
    it("아티스트 버튼 클릭 시 onArtistSelect가 호출된다", async () => {
      const onArtistSelect = vi.fn();
      const user = userEvent.setup();

      render(
        <SearchResults
          artists={[mockArtists[0]]}
          setlists={mockSetlists}
          onArtistSelect={onArtistSelect}
        />,
      );

      await user.click(screen.getByTestId("artist-button-a1"));
      expect(onArtistSelect).toHaveBeenCalledWith(mockArtists[0]);
    });
  });

  describe("TC-SRCH-018 — 필터 영역 표시 위치", () => {
    it("아티스트 버튼 아래에 필터와 공연 목록이 표시된다", () => {
      render(
        <SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />,
      );

      const results = screen.getByTestId("search-results");
      const artistButtons = screen.getByTestId("artist-buttons");
      const filters = screen.getByTestId("search-filters");
      const setlistList = screen.getByTestId("setlist-list");

      expect(results.contains(artistButtons)).toBe(true);
      expect(results.contains(filters)).toBe(true);
      expect(results.contains(setlistList)).toBe(true);

      const childOrder = Array.from(results.children).map((el) => el.getAttribute("data-testid"));
      expect(childOrder.indexOf("artist-buttons")).toBeLessThan(
        childOrder.indexOf("search-filters"),
      );
      expect(childOrder.indexOf("search-filters")).toBeLessThan(
        childOrder.indexOf("setlist-list"),
      );
      expect(screen.getByTestId("search-result-count")).toHaveTextContent(
        `총 ${mockSetlists.length}건 · 아티스트 1명`,
      );
    });
  });

  describe("TC-SRCH-019 — 공연 목록 기본 정렬 (최신순)", () => {
    it("공연 목록이 최신순으로 표시된다", () => {
      render(
        <SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />,
      );

      const sortedIds = ["s1", "s4", "s2", "s3"];
      const displayedOrder = sortedIds.map(
        (id) => screen.getByTestId(`setlist-date-${id}`).textContent,
      );
      expect(displayedOrder).toEqual(["2024-06-15", "2024-01-05", "2023-03-10", "2022-11-20"]);
    });
  });

  describe("TC-SRCH-020 — 공연 목록 표시 항목", () => {
    it("공연명, 날짜, 공연장, 위치, 가수명이 표시된다", () => {
      render(
        <SearchResults artists={[mockArtists[0]]} setlists={[mockSetlists[0]]} />,
      );

      expect(screen.getByTestId("setlist-event-s1")).toHaveTextContent("Music of the Spheres");
      expect(screen.getByTestId("setlist-date-s1")).toHaveTextContent("2024-06-15");
      expect(screen.getByTestId("setlist-venue-s1")).toHaveTextContent("Wembley Stadium");
      expect(screen.getByTestId("setlist-location-s1")).toHaveTextContent("London, United Kingdom");
      expect(screen.getByTestId("setlist-artist-s1")).toHaveTextContent("Coldplay");
    });
  });

  describe("TC-SRCH-021 — 공연 클릭 시 셋리스트 상세 이동", () => {
    it("공연 클릭 시 onSetlistSelect가 호출된다", async () => {
      const onSetlistSelect = vi.fn();
      const user = userEvent.setup();

      render(
        <SearchResults
          artists={[mockArtists[0]]}
          setlists={[mockSetlists[0]]}
          onSetlistSelect={onSetlistSelect}
        />,
      );

      await user.click(screen.getByTestId("setlist-link-s1"));
      expect(onSetlistSelect).toHaveBeenCalledWith(mockSetlists[0]);
    });
  });

  describe("TC-SRCH-024 — 재검색 시 결과 갱신", () => {
    it("새 아티스트·공연 데이터로 화면이 갱신된다", () => {
      const { rerender } = render(
        <SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />,
      );

      expect(screen.getByTestId("artist-name-a1")).toBeInTheDocument();

      const newArtist = { mbid: "b1", name: "BTS", imageUrl: "https://example.com/bts.jpg" };
      const newSetlist = {
        ...mockSetlists[0],
        id: "new-1",
        artist: { mbid: "b1", name: "BTS" },
      };

      rerender(<SearchResults artists={[newArtist]} setlists={[newSetlist]} />);

      expect(screen.queryByTestId("artist-name-a1")).not.toBeInTheDocument();
      expect(screen.getByTestId("artist-name-b1")).toHaveTextContent("BTS");
      expect(screen.getByTestId("setlist-item-new-1")).toBeInTheDocument();
    });
  });
});
