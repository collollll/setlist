import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { SearchFiltersPanel } from "@/components/search/SearchFilters";
import { SearchResults } from "@/components/search/SearchResults";
import { buildFilterOptions, createEmptyFilters } from "@/lib/search";
import { SEARCH_MESSAGES } from "@/types/search";
import { mockArtists, mockSetlists } from "../../fixtures/mock-data";

function FilterTestHarness() {
  const options = buildFilterOptions(mockSetlists);
  const [filters, setFilters] = useState(createEmptyFilters());

  return (
    <SearchFiltersPanel
      options={options}
      filters={filters}
      onChange={setFilters}
      onReset={() => setFilters(createEmptyFilters())}
    />
  );
}

describe("SearchFilters — 검색 필터", () => {
  describe("TC-SRCH-025 — 필터 버튼 클릭 시 드롭다운 표시", () => {
    it("나라·날짜·공연장 필터 버튼 클릭 시 드롭다운이 표시된다", async () => {
      const user = userEvent.setup();
      render(<FilterTestHarness />);

      await user.click(screen.getByTestId("filter-button-country"));
      expect(screen.getByTestId("filter-dropdown-country")).toBeInTheDocument();

      await user.click(screen.getByTestId("filter-button-date"));
      expect(screen.getByTestId("filter-dropdown-date")).toBeInTheDocument();

      await user.click(screen.getByTestId("filter-button-venue"));
      expect(screen.getByTestId("filter-dropdown-venue")).toBeInTheDocument();
    });
  });

  describe("TC-SRCH-026 — 필터 항목 구성", () => {
    it("나라, 날짜, 공연장, 가수 필터가 제공된다", () => {
      render(<FilterTestHarness />);

      expect(screen.getByTestId("filter-button-country")).toHaveTextContent("나라");
      expect(screen.getByTestId("filter-button-date")).toHaveTextContent("날짜");
      expect(screen.getByTestId("filter-button-venue")).toHaveTextContent("공연장");
      expect(screen.getByTestId("filter-button-artist")).toHaveTextContent("가수");
    });
  });

  describe("TC-SRCH-027 — 드롭다운 옵션 정렬 (결과 많은 순)", () => {
    it("드롭다운 옵션이 공연 수 많은 순으로 표시된다", async () => {
      const user = userEvent.setup();
      render(<FilterTestHarness />);

      await user.click(screen.getByTestId("filter-button-country"));
      const dropdown = screen.getByTestId("filter-dropdown-country");
      const options = within(dropdown).getAllByRole("option");

      expect(options[0]).toHaveTextContent("United Kingdom (2)");
    });
  });

  describe("TC-SRCH-028 — 나라 필터 적용", () => {
    it("나라 필터 적용 시 해당 국가 공연만 표시된다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-Japan"));

      expect(screen.getByTestId("setlist-item-s2")).toBeInTheDocument();
      expect(screen.queryByTestId("setlist-item-s1")).not.toBeInTheDocument();
    });
  });

  describe("TC-SRCH-029 — 날짜 필터 적용", () => {
    it("날짜 필터 적용 시 해당 연도 공연만 표시된다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-date"));
      await user.click(screen.getByTestId("filter-option-date-2022"));

      expect(screen.getByTestId("setlist-item-s3")).toBeInTheDocument();
      expect(screen.queryByTestId("setlist-item-s1")).not.toBeInTheDocument();
    });
  });

  describe("TC-SRCH-030 — 공연장 필터 적용", () => {
    it("공연장 필터 적용 시 해당 공연장만 표시된다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-venue"));
      await user.click(screen.getByTestId("filter-option-venue-Tokyo-Dome"));

      expect(screen.getByTestId("setlist-item-s2")).toBeInTheDocument();
      expect(screen.queryByTestId("setlist-item-s1")).not.toBeInTheDocument();
    });
  });

  describe("TC-SRCH-031 — 복수 필터 동시 적용", () => {
    it("나라·날짜·공연장 필터를 동시에 적용할 수 있다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-United-Kingdom"));
      await user.click(screen.getByTestId("filter-button-date"));
      await user.click(screen.getByTestId("filter-option-date-2024"));
      await user.click(screen.getByTestId("filter-button-venue"));
      await user.click(screen.getByTestId("filter-option-venue-Wembley-Stadium"));

      expect(screen.getByTestId("setlist-item-s1")).toBeInTheDocument();
      expect(screen.getByTestId("setlist-item-s4")).toBeInTheDocument();
      expect(screen.queryByTestId("setlist-item-s2")).not.toBeInTheDocument();
    });
  });

  describe("TC-SRCH-032 — 필터 적용 후 결과 없음", () => {
    it("필터 조합에 맞는 공연이 없으면 안내 메시지를 표시한다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-Japan"));
      await user.click(screen.getByTestId("filter-button-date"));
      await user.click(screen.getByTestId("filter-option-date-2024"));

      expect(screen.getByTestId("filter-no-results")).toHaveTextContent(
        SEARCH_MESSAGES.noResults,
      );
    });
  });

  describe("TC-SRCH-033 — 필터 초기화 버튼", () => {
    it("필터 초기화 시 전체 공연 목록이 복원된다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-Japan"));
      expect(screen.queryByTestId("setlist-item-s1")).not.toBeInTheDocument();

      await user.click(screen.getByTestId("filter-reset-button"));
      expect(screen.getByTestId("setlist-item-s1")).toBeInTheDocument();
      expect(screen.getByTestId("setlist-item-s2")).toBeInTheDocument();
    });

    it("필터 초기화 시 열려 있던 드롭다운이 닫힌다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      expect(screen.getByTestId("filter-dropdown-country")).toBeInTheDocument();

      await user.click(screen.getByTestId("filter-reset-button"));
      expect(screen.queryByTestId("filter-dropdown-country")).not.toBeInTheDocument();
    });
  });

  describe("TC-SRCH-034 — 필터 변경 시 즉시 반영", () => {
    it("필터 값 변경 시 공연 목록이 즉시 업데이트된다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-Japan"));
      expect(screen.getByTestId("setlist-item-s2")).toBeInTheDocument();

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-United-Kingdom"));
      expect(screen.getByTestId("setlist-item-s1")).toBeInTheDocument();
      expect(screen.queryByTestId("setlist-item-s2")).not.toBeInTheDocument();
    });
  });

  describe("TC-SRCH-036 — 필터 초기화 후 재적용", () => {
    it("초기화 후 필터를 다시 적용할 수 있다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-venue"));
      await user.click(screen.getByTestId("filter-option-venue-Tokyo-Dome"));
      expect(screen.getByTestId("setlist-item-s2")).toBeInTheDocument();

      await user.click(screen.getByTestId("filter-reset-button"));

      await user.click(screen.getByTestId("filter-button-venue"));
      await user.click(screen.getByTestId("filter-option-venue-Wembley-Stadium"));
      expect(screen.getByTestId("setlist-item-s1")).toBeInTheDocument();
      expect(screen.getByTestId("setlist-item-s4")).toBeInTheDocument();
    });
  });

  describe("필터 개별 해제 — 전체보기", () => {
    it("선택된 필터 드롭다운에서 전체보기를 누르면 해당 필터만 해제된다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-Japan"));
      await user.click(screen.getByTestId("filter-button-date"));
      await user.click(screen.getByTestId("filter-option-date-2024"));
      expect(screen.queryByTestId("setlist-item-s1")).not.toBeInTheDocument();

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-all"));
      expect(screen.getByTestId("setlist-item-s1")).toBeInTheDocument();
      expect(screen.queryByTestId("setlist-item-s3")).not.toBeInTheDocument();
    });
  });

  describe("적용 중인 필터 강조", () => {
    it("드롭다운에서 현재 적용된 필터 옵션을 강조한다", async () => {
      const user = userEvent.setup();
      render(<SearchResults artists={[mockArtists[0]]} setlists={mockSetlists} />);

      await user.click(screen.getByTestId("filter-button-country"));
      await user.click(screen.getByTestId("filter-option-country-Japan"));
      await user.click(screen.getByTestId("filter-button-country"));

      expect(screen.getByTestId("filter-option-country-Japan")).toHaveClass(/dropdownItemActive/);
      expect(screen.getByTestId("filter-option-country-all")).not.toHaveClass(/dropdownItemActive/);
    });
  });
});
