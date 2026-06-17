"use client";

import { useAppRouter } from "@/lib/navigation/useAppRouter";
import { formatSetlistLocation, getSetlistConcertTitle } from "@/lib/search";
import { getConcertStatus } from "@/lib/artist/filters";
import type { Setlist } from "@/types/search";
import styles from "./ConcertHistoryList.module.css";

export interface ConcertHistoryListProps {
  setlists: Setlist[];
}

const STATUS_LABELS = {
  ongoing: "진행 중",
  upcoming: "예정",
  past: "종료",
} as const;

function formatMonthYear(eventDate: string): string {
  const date = new Date(eventDate);
  if (Number.isNaN(date.getTime())) return eventDate;
  return date
    .toLocaleDateString("en-US", { month: "short", year: "numeric" })
    .toUpperCase();
}

function buildMarkerLabel(setlist: Setlist): string {
  const tour = setlist.tour?.name?.trim();
  if (tour) {
    const token = tour.split(/\s+/).find((word) => /[a-z0-9]/i.test(word)) ?? tour;
    const compact = token.replace(/[^a-z0-9]/gi, "").toUpperCase();
    if (compact) return compact.slice(0, 4);
  }
  return setlist.artist.name.replace(/[^a-z0-9]/gi, "").toUpperCase().slice(0, 3) || "SET";
}

export function ConcertHistoryList({ setlists }: ConcertHistoryListProps) {
  const router = useAppRouter();

  return (
    <ul data-testid="concert-history-list" className={styles.list}>
      {setlists.map((setlist) => {
        const status = getConcertStatus(setlist.eventDate);
        return (
          <li key={setlist.id}>
            <button
              type="button"
              data-testid={`concert-item-${setlist.id}`}
              className={`${styles.item} ${styles[status]}`}
              onClick={() => router.push(`/setlist/${encodeURIComponent(setlist.id)}`)}
            >
              <span className={styles.statusRail}>
                <span data-testid={`concert-status-${setlist.id}`} className={styles.statusText}>
                  {STATUS_LABELS[status]}
                </span>
              </span>

              <span className={styles.marker} aria-hidden="true">
                {buildMarkerLabel(setlist)}
              </span>

              <span className={styles.content}>
                <span data-testid={`concert-date-${setlist.id}`} className={styles.date}>
                  {formatMonthYear(setlist.eventDate)}
                </span>
                <span data-testid={`concert-event-${setlist.id}`} className={styles.title}>
                  {getSetlistConcertTitle(setlist)}
                </span>
                <span className={styles.meta}>
                  {setlist.tour?.name ? `${setlist.tour.name} · ` : ""}
                  {formatSetlistLocation(setlist)}
                </span>
                <span data-testid={`concert-venue-${setlist.id}`} className={styles.srOnly}>
                  {setlist.venue.name}
                </span>
                <span data-testid={`concert-location-${setlist.id}`} className={styles.srOnly}>
                  {formatSetlistLocation(setlist)}
                </span>
              </span>

              <span className={styles.action}>
                <span className={styles.actionButton}>View Setlist</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
