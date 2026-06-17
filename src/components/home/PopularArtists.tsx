"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HOME_MESSAGES, POPULAR_ARTISTS_MAX, type PopularArtistCard } from "@/types/home";
import { PopularArtistCardItem } from "./PopularArtistCard";
import { SectionHeader } from "./SectionHeader";
import styles from "./PopularArtists.module.css";

/** 카드 최소 너비(이미지 80px + 패딩) + 열 간격 */
const ARTIST_MIN_SLOT_WIDTH = 96;
const ARTIST_GAP = 24;

async function fetchPopularArtistsByLimit(limit: number): Promise<PopularArtistCard[]> {
  const res = await fetch(`/api/home/artists?limit=${limit}`);
  if (!res.ok) throw new Error("load failed");
  return res.json();
}

export function calculatePopularArtistCount(containerWidth: number): number {
  if (containerWidth <= 0) return POPULAR_ARTISTS_MAX;
  const count = Math.floor(
    (containerWidth + ARTIST_GAP) / (ARTIST_MIN_SLOT_WIDTH + ARTIST_GAP),
  );
  return Math.min(POPULAR_ARTISTS_MAX, Math.max(1, count));
}

function gridColumnsStyle(count: number): { gridTemplateColumns: string } {
  return { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` };
}

function ArtistSkeleton({ count }: { count: number }) {
  return (
    <div
      data-testid="popular-artists-skeleton"
      className={styles.row}
      style={gridColumnsStyle(count)}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.skeletonCell}>
          <div className={styles.skeletonAvatar} />
        </div>
      ))}
    </div>
  );
}

export interface PopularArtistsProps {
  fetchPopularArtists?: (limit: number) => Promise<PopularArtistCard[]>;
  onLoadingChange?: (isLoading: boolean) => void;
}

export function PopularArtists({
  fetchPopularArtists = fetchPopularArtistsByLimit,
  onLoadingChange,
}: PopularArtistsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleCount, setVisibleCount] = useState<number | null>(null);
  const [artists, setArtists] = useState<PopularArtistCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const updateVisibleCount = useCallback((width: number) => {
    setVisibleCount(calculatePopularArtistCount(width));
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    updateVisibleCount(element.clientWidth);

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        updateVisibleCount(entry.contentRect.width);
      }, 150);
    });

    observer.observe(element);
    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [updateVisibleCount]);

  useEffect(() => {
    if (visibleCount === null) return;

    let cancelled = false;
    setIsLoading(true);
    onLoadingChange?.(true);

    fetchPopularArtists(visibleCount)
      .then((data) => {
        if (!cancelled) {
          setArtists(data.slice(0, visibleCount));
          setError(null);
          setIsLoading(false);
          onLoadingChange?.(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setArtists([]);
          setError(HOME_MESSAGES.loadError);
          setIsLoading(false);
          onLoadingChange?.(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fetchPopularArtists, onLoadingChange, visibleCount]);

  const skeletonCount = visibleCount ?? POPULAR_ARTISTS_MAX;
  const displayCount = artists.length > 0 ? artists.length : skeletonCount;

  return (
    <section ref={sectionRef} data-testid="popular-artists" className={styles.section}>
      <SectionHeader
        title="Popular Artists"
        titleTestId="popular-artists-title"
        linkHref="/artists"
        linkTestId="popular-artists-link"
      />

      {isLoading && <ArtistSkeleton count={skeletonCount} />}

      {!isLoading && error && (
        <p data-testid="popular-artists-error" className={styles.message} role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && artists.length === 0 && (
        <p data-testid="popular-artists-empty" className={styles.message} role="status">
          {HOME_MESSAGES.emptyArtists}
        </p>
      )}

      {!isLoading && !error && artists.length > 0 && (
        <div
          data-testid="popular-artists-row"
          className={styles.row}
          style={gridColumnsStyle(displayCount)}
        >
          {artists.map((artist) => (
            <PopularArtistCardItem key={artist.mbid} artist={artist} />
          ))}
        </div>
      )}
    </section>
  );
}
