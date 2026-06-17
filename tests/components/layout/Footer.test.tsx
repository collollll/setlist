import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/layout/Footer";

describe("Footer", () => {
  describe("TC-MAIN-035 — 푸터 표시", () => {
    it("푸터가 표시된다", () => {
      render(<Footer />);
      expect(screen.getByTestId("site-footer")).toBeInTheDocument();
    });
  });

  describe("TC-MAIN-036 — 푸터 좌측 로고", () => {
    it("축소 로고 텍스트가 표시된다", () => {
      render(<Footer />);
      expect(screen.getByTestId("footer-logo")).toHaveTextContent("On Stage");
    });
  });

  describe("TC-MAIN-037 — 푸터 네비게이션", () => {
    it("SETLISTS, ARTISTS, STATISTICS 링크가 표시된다", () => {
      render(<Footer />);
      expect(screen.getByTestId("footer-nav-setlists")).toBeInTheDocument();
      expect(screen.getByTestId("footer-nav-artists")).toBeInTheDocument();
      expect(screen.getByTestId("footer-nav-statistics")).toBeInTheDocument();
    });
  });

  describe("TC-MAIN-038 — 푸터 외부 링크", () => {
    it("setlist.fm 링크가 표시된다", () => {
      render(<Footer />);
      expect(screen.getByTestId("footer-external-setlistfm")).toHaveAttribute(
        "href",
        "https://www.setlist.fm/",
      );
    });
  });

  describe("TC-MAIN-039 — 외부 링크 새 탭 열기", () => {
    it("target=_blank 및 rel=noopener noreferrer가 설정된다", () => {
      render(<Footer />);
      const link = screen.getByTestId("footer-external-setlistfm");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link.className).not.toMatch(/underline/);
    });
  });

  describe("TC-MAIN-040 — 저작권 표시", () => {
    it("저작권 문구가 외부 링크 하단에 표시된다", () => {
      render(<Footer />);
      expect(screen.getByTestId("footer-copyright")).toHaveTextContent("On Stage");
    });
  });
});
