"use client";

import { useEffect, useState } from "react";
import { HOME_MESSAGES, POPULAR_SETLISTS_MAX, type PopularSetlistCard } from "@/types/home";
import { PopularSetlistCardItem } from "./PopularSetlistCard";
import { SectionHeader } from "./SectionHeader";
import styles from "./PopularSetlists.module.css";

async function defaultFetchPopularSetlists(): Promise<PopularSetlistCard[]> {
  const res = await fetch("/api/home/setlists");
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? HOME_MESSAGES.loadError);
  }
  return res.json();
}

function SetlistSkeleton() {
  return (
    <div data-testid="popular-setlists-skeleton" className={styles.skeletonGrid}>
      {Array.from({ length: POPULAR_SETLISTS_MAX }).map((_, index) => (
        <div key={index} className={styles.skeletonCard} />
      ))}
    </div>
  );
}

export interface PopularSetlistsProps {
  fetchPopularSetlists?: () => Promise<PopularSetlistCard[]>;
  onLoadingChange?: (isLoading: boolean) => void;
}

export function PopularSetlists({
  fetchPopularSetlists = defaultFetchPopularSetlists,
  onLoadingChange,
}: PopularSetlistsProps) {
  const [setlists, setSetlists] = useState<PopularSetlistCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    onLoadingChange?.(true);

    fetchPopularSetlists()
      .then((data) => {
        if (!cancelled) {
          setSetlists(data);
          setError(null);
          setIsLoading(false);
          onLoadingChange?.(false);
        }
      })
      .catch((fetchError) => {
        if (!cancelled) {
          setSetlists([]);
          const message =
            fetchError instanceof Error &&
            (fetchError.message === HOME_MESSAGES.loadError ||
              fetchError.message === HOME_MESSAGES.rateLimited)
              ? fetchError.message
              : HOME_MESSAGES.loadError;
          setError(message);
          setIsLoading(false);
          onLoadingChange?.(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fetchPopularSetlists, onLoadingChange]);

  return (
    <section data-testid="popular-setlists" className={styles.section}>
      <SectionHeader
        title="Popular Setlists"
        titleTestId="popular-setlists-title"
        linkHref="/setlists"
        linkTestId="popular-setlists-link"
      />

      {isLoading && <SetlistSkeleton />}

      {!isLoading && error && (
        <p data-testid="popular-setlists-error" className={styles.message} role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && setlists.length === 0 && (
        <p data-testid="popular-setlists-empty" className={styles.message} role="status">
          {HOME_MESSAGES.emptySetlists}
        </p>
      )}

      {!isLoading && !error && setlists.length > 0 && (
        <div data-testid="popular-setlists-grid" className={styles.grid}>
          {setlists.map((setlist) => (
            <PopularSetlistCardItem key={setlist.id} setlist={setlist} />
          ))}
        </div>
      )}
    </section>
  );
}
