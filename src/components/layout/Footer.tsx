import Link from "next/link";
import { EXTERNAL_LINKS, NAV_ITEMS, SITE_NAME } from "@/types/home";
import styles from "./Footer.module.css";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer data-testid="site-footer" className={styles.footer}>
      <div className={styles.topRow}>
        <div className={styles.brand}>
          <span data-testid="footer-logo" className={styles.logo}>
            {SITE_NAME}
          </span>
        </div>

        <nav data-testid="footer-nav" className={styles.nav} aria-label="Footer navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              data-testid={`footer-nav-${item.id}`}
              className={styles.navLink}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.external}>
          <a
            href={EXTERNAL_LINKS.setlistFm}
            data-testid="footer-external-setlistfm"
            className={styles.externalLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            setlist.fm
          </a>
          <p data-testid="footer-copyright" className={styles.copyright}>
            © {CURRENT_YEAR} {SITE_NAME}. All rights reserved.
          </p>
          <p className={styles.copyrightSub}>
            공연 셋리스트 검색 서비스 · 데이터 출처: setlist.fm, Last.fm
          </p>
        </div>
      </div>
    </footer>
  );
}
