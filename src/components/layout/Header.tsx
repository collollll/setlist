"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HeaderSearchBar } from "@/components/layout/HeaderSearchBar";
import { useShowHeaderSearch } from "@/lib/hooks/useShowHeaderSearch";
import { NAV_ITEMS, SITE_NAME } from "@/types/home";
import type { NavItemId } from "@/types/home";
import styles from "./Header.module.css";

function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const showHeaderSearch = useShowHeaderSearch();

  return (
    <header data-testid="site-header" className={styles.header}>
      <div className={`${styles.inner} ${showHeaderSearch ? styles.innerWithSearch : ""}`}>
        <div className={styles.leading}>
          <Link href="/" prefetch data-testid="header-logo" className={styles.logo}>
            {SITE_NAME}
          </Link>

          <nav
            data-testid="header-nav"
            className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                prefetch
                data-testid={`nav-link-${item.id}`}
                data-active={isNavActive(pathname, item.href) ? "true" : "false"}
                className={`${styles.navLink} ${
                  isNavActive(pathname, item.href) ? styles.navLinkActive : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {showHeaderSearch && (
          <div className={styles.searchCenter}>
            <HeaderSearchBar />
          </div>
        )}

        <div className={styles.actions}>
          <Link
            href="/login"
            data-testid="login-button"
            className={styles.loginButton}
            aria-label="Sign in"
          >
            <svg
              className={styles.loginIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20c0-4 3.5-6 7-6s7 2 7 6" strokeLinecap="round" />
            </svg>
          </Link>
          <button
            type="button"
            data-testid="mobile-menu-button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-label="Open menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}

export function getActiveNavId(pathname: string): NavItemId | null {
  const match = NAV_ITEMS.find((item) => isNavActive(pathname, item.href));
  return match?.id ?? null;
}
