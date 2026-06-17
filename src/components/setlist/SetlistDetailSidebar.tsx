import { formatSetlistLocation } from "@/lib/search";
import type { Setlist } from "@/types/search";
import styles from "./SetlistDetailSidebar.module.css";

export interface SetlistDetailSidebarProps {
  setlist: Setlist;
  startTime?: string;
  endTime?: string;
  duration?: string;
  info?: string;
}

export function SetlistDetailSidebar({
  setlist,
  startTime,
  endTime,
  duration,
  info,
}: SetlistDetailSidebarProps) {
  const location = formatSetlistLocation(setlist);
  const hasTimes = Boolean(startTime || endTime || duration);

  return (
    <aside data-testid="setlist-detail-sidebar" className={styles.sidebar}>
      <article data-testid="setlist-venue-card" className={styles.venueCard}>
        <div className={styles.venueImagePlaceholder} aria-hidden="true" />
        <div className={styles.venueBanner}>
          <h2 className={styles.venueName}>{setlist.venue.name}</h2>
        </div>
        <div className={styles.venueBody}>
          <span data-testid="setlist-sidebar-location" className={styles.locationText}>
            {location}
          </span>
        </div>
      </article>

      {hasTimes && (
        <article data-testid="setlist-times-card" className={styles.timesCard}>
          <div data-testid="setlist-times" className={styles.times}>
            {startTime && <span>시작 {startTime}</span>}
            {endTime && <span>종료 {endTime}</span>}
            {duration && <span>길이 {duration}</span>}
          </div>
        </article>
      )}

      {info && (
        <article data-testid="setlist-info-card" className={styles.infoCard}>
          <p data-testid="setlist-info-text" className={styles.infoText}>
            {info}
          </p>
        </article>
      )}
    </aside>
  );
}
