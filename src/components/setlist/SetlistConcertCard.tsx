import Link from "next/link";
import { formatSetlistDate, formatSetlistLocation, getSetlistConcertTitle } from "@/lib/search";
import { buildArtistPageHref } from "@/lib/setlist/parse";
import type { Setlist } from "@/types/search";
import styles from "./SetlistConcertCard.module.css";

export interface SetlistConcertCardProps {
  setlist: Setlist;
  onClick?: () => void;
  href?: string;
  showArtistLink?: boolean;
  showTour?: boolean;
  startTime?: string;
  endTime?: string;
  duration?: string;
  variant?: "default" | "search";
}

function CardContent({
  setlist,
  showArtistLink,
  showTour,
  startTime,
  endTime,
  duration,
  variant,
}: Omit<SetlistConcertCardProps, "onClick" | "href">) {
  if (variant === "search") {
    const venueName = setlist.venue.name?.trim();
    const locationStr = formatSetlistLocation(setlist);
    const fullMeta = venueName ? `${venueName} · ${locationStr}` : locationStr;
    return (
      <>
        <span data-testid={`setlist-date-${setlist.id}`} className={styles.searchDate}>
          {formatSetlistDate(setlist.eventDate)}
        </span>
        <strong data-testid={`setlist-event-${setlist.id}`} className={styles.searchTitle}>
          {getSetlistConcertTitle(setlist)}
        </strong>
        <span data-testid={`setlist-location-${setlist.id}`} className={styles.searchMeta}>
          {fullMeta}
        </span>
        <span data-testid={`setlist-artist-${setlist.id}`} className={styles.searchArtist}>
          {setlist.artist.name}
        </span>
      </>
    );
  }

  return (
    <>
      <span data-testid={`setlist-event-${setlist.id}`}>{getSetlistConcertTitle(setlist)}</span>
      <span data-testid={`setlist-date-${setlist.id}`}>{formatSetlistDate(setlist.eventDate)}</span>
      <span data-testid={`setlist-venue-${setlist.id}`}>{setlist.venue.name}</span>
      <span data-testid={`setlist-location-${setlist.id}`}>
        {formatSetlistLocation(setlist)}
      </span>
      {showArtistLink ? (
        <Link
          href={buildArtistPageHref(setlist)}
          data-testid={`setlist-artist-${setlist.id}`}
          className={styles.artistLink}
          onClick={(e) => e.stopPropagation()}
        >
          {setlist.artist.name}
        </Link>
      ) : (
        <span data-testid={`setlist-artist-${setlist.id}`}>{setlist.artist.name}</span>
      )}
      {showTour && setlist.tour?.name && (
        <span data-testid={`setlist-tour-${setlist.id}`} className={styles.tour}>
          {setlist.tour.name}
        </span>
      )}
      {(startTime || endTime || duration) && (
        <div data-testid={`setlist-times-${setlist.id}`} className={styles.times}>
          {startTime && <span>시작 {startTime}</span>}
          {endTime && <span>종료 {endTime}</span>}
          {duration && <span>길이 {duration}</span>}
        </div>
      )}
    </>
  );
}

export function SetlistConcertCard({
  setlist,
  onClick,
  href,
  showArtistLink = false,
  showTour = false,
  startTime,
  endTime,
  duration,
  variant = "default",
}: SetlistConcertCardProps) {
  const className = variant === "search" ? `${styles.card} ${styles.searchCard}` : styles.card;
  const content = (
    <CardContent
      setlist={setlist}
      showArtistLink={showArtistLink}
      showTour={showTour}
      startTime={startTime}
      endTime={endTime}
      duration={duration}
      variant={variant}
    />
  );

  if (href) {
    return (
      <Link
        href={href}
        data-testid={`setlist-link-${setlist.id}`}
        className={className}
      >
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        data-testid={`setlist-link-${setlist.id}`}
        className={className}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  return (
    <div data-testid={`setlist-card-${setlist.id}`} className={`${className} ${styles.static}`}>
      {content}
    </div>
  );
}
