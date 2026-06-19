import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchSection } from "@/components/search";
import { SEARCH_MESSAGES } from "@/types/search";
import { mockArtists, mockSetlists } from "../../fixtures/mock-data";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/search",
  useSearchParams: () => new URLSearchParams(),
}));

describe("SearchSection", () => {
  describe("TC-SRCH-012 — 검색 API 오류 처리", () => {
    it("검색 API 오류 시 오류 메시지를 표시한다", async () => {
      const user = userEvent.setup();

      render(
        <SearchSection
          fetchAutocomplete={vi.fn().mockResolvedValue([])}
          fetchSearchResults={vi.fn().mockRejectedValue(new Error("API error"))}
        />,
      );

      await user.type(screen.getByTestId("search-input"), "Coldplay");
      await user.click(screen.getByTestId("search-button"));

      await waitFor(() => {
        expect(screen.getByTestId("search-error")).toHaveTextContent(
          SEARCH_MESSAGES.apiError,
        );
      });
    });
  });

  it("검색 성공 시 결과를 표시한다", async () => {
    const user = userEvent.setup();

      render(
        <SearchSection
          fetchAutocomplete={vi.fn().mockResolvedValue([])}
          fetchSearchResults={vi
            .fn()
            .mockResolvedValue({ artists: [mockArtists[0]], setlists: mockSetlists })}
        />,
      );

    await user.type(screen.getByTestId("search-input"), "Coldplay");
    await user.click(screen.getByTestId("search-button"));

    await waitFor(() => {
      expect(screen.getByTestId("search-results")).toBeInTheDocument();
      expect(screen.getByTestId("artist-name-a1")).toBeInTheDocument();
    });
  });
});
