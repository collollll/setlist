import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Header } from "@/components/layout/Header";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn() }),
}));

describe("Header", () => {
  describe("TC-MAIN-005 — 헤더 로고 표시", () => {
    it("On Stage 로고 텍스트가 표시된다", () => {
      render(<Header />);
      expect(screen.getByTestId("header-logo")).toHaveTextContent("On Stage");
    });
  });

  describe("TC-MAIN-007 — 네비게이션 메뉴 표시", () => {
    it("SETLISTS, ARTISTS, STATISTICS 메뉴가 표시된다", () => {
      render(<Header />);
      expect(screen.getByTestId("nav-link-setlists")).toHaveTextContent("SETLISTS");
      expect(screen.getByTestId("nav-link-artists")).toHaveTextContent("ARTISTS");
      expect(screen.getByTestId("nav-link-statistics")).toHaveTextContent("STATISTICS");
    });
  });

  describe("TC-MAIN-008 — 현재 페이지 네비게이션 활성 표시", () => {
    it("메인 페이지에서는 활성 메뉴가 없다", () => {
      render(<Header />);
      expect(screen.getByTestId("nav-link-setlists")).toHaveAttribute("data-active", "false");
    });
  });

  describe("TC-MAIN-012 — 로그인 아이콘 표시", () => {
    it("로그인 버튼이 표시된다", () => {
      render(<Header />);
      expect(screen.getByTestId("login-button")).toBeInTheDocument();
    });
  });

  describe("TC-MAIN-014 — 모바일 햄버거 메뉴", () => {
    it("햄버거 버튼 클릭 시 네비게이션이 펼쳐진다", async () => {
      const user = userEvent.setup();
      render(<Header />);

      await user.click(screen.getByTestId("mobile-menu-button"));
      expect(screen.getByTestId("header-nav")).toHaveClass(/navOpen/);
    });
  });
});
