import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchBar } from "@/components/search/SearchBar";
import { AUTOCOMPLETE_DEBOUNCE_MS, SEARCH_MESSAGES } from "@/types/search";
import { createManyAutocompleteArtists } from "../../fixtures/mock-data";

async function focusAndTypeForAutocomplete(
  user: ReturnType<typeof userEvent.setup>,
  value: string,
) {
  const input = screen.getByTestId("search-input");
  await user.click(input);
  await user.type(input, value);
  await waitFor(
    () => {
      expect(input).toHaveValue(value);
    },
    { timeout: AUTOCOMPLETE_DEBOUNCE_MS + 500 },
  );
  await new Promise((resolve) => setTimeout(resolve, AUTOCOMPLETE_DEBOUNCE_MS + 50));
}

describe("SearchBar — 기본 검색", () => {
  describe("TC-SRCH-001 — 검색창 초기 표시", () => {
    it("검색 입력창과 검색 버튼이 표시된다", () => {
      render(<SearchBar onSearch={vi.fn()} />);

      expect(screen.getByTestId("search-input")).toBeInTheDocument();
      expect(screen.getByTestId("search-button")).toHaveTextContent("검색");
      expect(screen.getByPlaceholderText("아티스트나 공연장을 검색해 보세요")).toBeInTheDocument();
    });
  });

  describe("TC-SRCH-002 — 1글자 입력 시 자동완성 표시", () => {
    it("1글자 입력 시 자동완성 API를 호출하고 목록을 표시한다", async () => {
      const artists = [{ mbid: "1", name: "BTS" }];
      const fetchAutocomplete = vi.fn().mockResolvedValue(artists);
      const user = userEvent.setup();

      render(<SearchBar onSearch={vi.fn()} fetchAutocomplete={fetchAutocomplete} />);
      await focusAndTypeForAutocomplete(user, "B");

      await waitFor(() => {
        expect(fetchAutocomplete).toHaveBeenCalledWith("B", expect.any(AbortSignal));
        expect(screen.getByTestId("autocomplete-list")).toBeInTheDocument();
      });
    });
  });

  describe("TC-SRCH-003 — 2글자 이상 입력 시 자동완성 표시", () => {
    it("2글자 이상 입력 시 자동완성 목록을 표시한다", async () => {
      const artists = [{ mbid: "1", name: "BTS" }];
      const fetchAutocomplete = vi.fn().mockResolvedValue(artists);
      const user = userEvent.setup();

      render(<SearchBar onSearch={vi.fn()} fetchAutocomplete={fetchAutocomplete} />);
      await focusAndTypeForAutocomplete(user, "BTS");

      await waitFor(() => {
        expect(fetchAutocomplete).toHaveBeenCalledWith("BTS", expect.any(AbortSignal));
        expect(screen.getByTestId("autocomplete-list")).toBeInTheDocument();
        expect(screen.getByText("BTS")).toBeInTheDocument();
      });
    });
  });

  describe("TC-SRCH-004 — 자동완성 최대 5개 제한", () => {
    it("자동완성 목록은 최대 5개까지만 표시한다", async () => {
      const fetchAutocomplete = vi
        .fn()
        .mockResolvedValue(createManyAutocompleteArtists(8));
      const user = userEvent.setup();

      render(<SearchBar onSearch={vi.fn()} fetchAutocomplete={fetchAutocomplete} />);
      await focusAndTypeForAutocomplete(user, "ab");

      await waitFor(() => {
        const items = screen.getAllByRole("option");
        expect(items).toHaveLength(5);
      });
    });
  });

  describe("TC-SRCH-005 — 자동완성 항목 선택 후 검색", () => {
    it("자동완성 항목 클릭 시 검색이 실행된다", async () => {
      const onSearch = vi.fn();
      const fetchAutocomplete = vi
        .fn()
        .mockResolvedValue([{ mbid: "1", name: "Coldplay" }]);
      const user = userEvent.setup();

      render(<SearchBar onSearch={onSearch} fetchAutocomplete={fetchAutocomplete} />);
      await focusAndTypeForAutocomplete(user, "Co");

      await waitFor(() => screen.getByText("Coldplay"));
      await user.click(screen.getByText("Coldplay"));

      expect(screen.getByTestId("search-input")).toHaveValue("");
      expect(onSearch).toHaveBeenCalledWith("Coldplay");
    });
  });

  describe("TC-SRCH-006 — 검색 버튼 클릭으로 검색 실행", () => {
    it("검색 버튼 클릭 시 onSearch가 호출된다", async () => {
      const onSearch = vi.fn();
      const user = userEvent.setup();

      render(<SearchBar onSearch={onSearch} />);
      await user.type(screen.getByTestId("search-input"), "Coldplay");
      await user.click(screen.getByTestId("search-button"));

      expect(onSearch).toHaveBeenCalledWith("Coldplay");
      expect(screen.getByTestId("search-input")).toHaveValue("");
    });
  });

  describe("TC-SRCH-007 — Enter 키로 검색 실행", () => {
    it("Enter 키 입력 시 onSearch가 호출된다", async () => {
      const onSearch = vi.fn();
      const user = userEvent.setup();

      render(<SearchBar onSearch={onSearch} />);
      await user.type(screen.getByTestId("search-input"), "Coldplay{Enter}");

      expect(onSearch).toHaveBeenCalledWith("Coldplay");
    });
  });

  describe("자동완성 키보드 탐색", () => {
    it("화살표 키로 항목을 이동하고 Enter로 검색한다", async () => {
      const onSearch = vi.fn();
      const fetchAutocomplete = vi.fn().mockResolvedValue([
        { mbid: "1", name: "Coldplay" },
        { mbid: "2", name: "Cold" },
      ]);
      const user = userEvent.setup();

      render(<SearchBar onSearch={onSearch} fetchAutocomplete={fetchAutocomplete} />);
      await focusAndTypeForAutocomplete(user, "Co");

      await waitFor(() => screen.getByTestId("autocomplete-list"));

      await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");

      expect(onSearch).toHaveBeenCalledWith("Cold");
      expect(screen.getByTestId("search-input")).toHaveValue("");
    });
  });

  describe("TC-SRCH-009 — 빈 문자열 검색", () => {
    it("빈 입력 검색 시 안내 메시지를 표시하고 검색하지 않는다", async () => {
      const onSearch = vi.fn();
      const user = userEvent.setup();

      render(<SearchBar onSearch={onSearch} />);
      await user.click(screen.getByTestId("search-button"));

      expect(onSearch).not.toHaveBeenCalled();
      expect(screen.getByTestId("search-hint")).toHaveTextContent(
        SEARCH_MESSAGES.emptyQuery,
      );
      expect(screen.getByTestId("search-input")).toHaveValue("");
    });
  });

  describe("TC-SRCH-010 — 공백만 입력한 검색", () => {
    it("공백만 입력 시 TC-SRCH-009와 동일하게 처리한다", async () => {
      const onSearch = vi.fn();
      const user = userEvent.setup();

      render(<SearchBar onSearch={onSearch} />);
      await user.type(screen.getByTestId("search-input"), "   ");
      await user.click(screen.getByTestId("search-button"));

      expect(onSearch).not.toHaveBeenCalled();
      expect(screen.getByTestId("search-hint")).toHaveTextContent(
        SEARCH_MESSAGES.emptyQuery,
      );
      expect(screen.getByTestId("search-input")).toHaveValue("");
    });
  });

  describe("TC-SRCH-011 — 자동완성 API 오류 처리", () => {
    it("자동완성 API 오류 시 크래시 없이 목록을 표시하지 않는다", async () => {
      const fetchAutocomplete = vi.fn().mockRejectedValue(new Error("API error"));
      const user = userEvent.setup();

      render(<SearchBar onSearch={vi.fn()} fetchAutocomplete={fetchAutocomplete} />);
      await focusAndTypeForAutocomplete(user, "BT");

      await waitFor(() => {
        expect(screen.queryByTestId("autocomplete-list")).not.toBeInTheDocument();
      });
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });
});
