import Link from "next/link";
import { getSetlistConcertTitle } from "@/lib/search";
import { buildArtistPageHref } from "@/lib/setlist/parse";
import type { Setlist } from "@/types/search";
import styles from "./SetlistDetailHeader.module.css";

export interface SetlistDetailHeaderProps {
  setlist: Setlist;
}

export function SetlistDetailHeader({ setlist }: SetlistDetailHeaderProps) {
  const tourName = setlist.tour?.name?.trim();
  const concertTitle = getSetlistConcertTitle(setlist);
  const showTourBadge = Boolean(tourName && tourName !== concertTitle);

  return (
    <header data-testid="setlist-detail-header" className={styles.header}>
      {showTourBadge && (
        <span data-testid="setlist-tour-badge" className={styles.tourBadge}>
          {tourName}
        </span>
      )}

      <h1 data-testid="setlist-event-title" className={styles.eventName}>
        {concertTitle}
      </h1>

      <Link
        href={buildArtistPageHref(setlist)}
        data-testid="setlist-artist-link"
        className={styles.artistName}
      >
        {setlist.artist.name}
      </Link>
    </header>
  );
}
