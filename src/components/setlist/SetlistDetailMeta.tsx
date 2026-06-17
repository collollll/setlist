import { formatSetlistDate } from "@/lib/search";
import type { Setlist } from "@/types/search";
import styles from "./SetlistDetailMeta.module.css";

export interface SetlistDetailMetaProps {
  setlist: Setlist;
}

export function SetlistDetailMeta({ setlist }: SetlistDetailMetaProps) {
  const venueLine = [setlist.venue.name, setlist.venue.city.country.name]
    .filter(Boolean)
    .join(", ");

  return (
    <div data-testid="setlist-detail-meta" className={styles.metaRow}>
      <div className={styles.metaItems}>
        <div data-testid="setlist-date-row" className={styles.metaItem}>
          <span className={styles.metaIcon} aria-hidden="true">
            📅
          </span>
          <div className={styles.metaText}>
            <span className={styles.metaLabel}>날짜</span>
            <span className={styles.metaValue}>{formatSetlistDate(setlist.eventDate)}</span>
          </div>
        </div>
        <div data-testid="setlist-venue-row" className={styles.metaItem}>
          <span className={styles.metaIcon} aria-hidden="true">
            📍
          </span>
          <div className={styles.metaText}>
            <span className={styles.metaLabel}>공연장</span>
            <span className={styles.metaValue}>{venueLine}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        data-testid="setlist-add-to-concerts"
        className={styles.addButton}
      >
        <span aria-hidden="true">+</span> 내 콘서트에 추가
      </button>
    </div>
  );
}
