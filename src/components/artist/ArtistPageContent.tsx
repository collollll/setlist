"use client";

import { useCallback, useEffect, useState } from "react";
import { useCompleteNavigationWhenReady } from "@/lib/navigation/useCompleteNavigationWhenReady";
import { fetchArtistDetail } from "@/lib/artist/client";
import {
  ARTIST_MESSAGES,
  type ArtistDetail,
  type ArtistTabId,
} from "@/types/artist";
import { ArtistHeader } from "./ArtistHeader";
import { ArtistSkeleton } from "./ArtistSkeleton";
import { ArtistTabs } from "./ArtistTabs";
import { ConcertsTab } from "./ConcertsTab";
import { SetlistStatsTab } from "./SetlistStatsTab";
import styles from "./ArtistPageContent.module.css";

export interface ArtistPageContentProps {
  mbid: string;
  nameHint?: string;
}

export function ArtistPageContent({ mbid, nameHint }: ArtistPageContentProps) {
  const [artist, setArtist] = useState<ArtistDetail | null>(null);
  const [activeTab, setActiveTab] = useState<ArtistTabId>("stats");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadArtist = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchArtistDetail(mbid, nameHint);
      setArtist(data);
    } catch (loadError) {
      setArtist(null);
      setError(
        loadError instanceof Error &&
          loadError.message === ARTIST_MESSAGES.notFound
          ? ARTIST_MESSAGES.notFound
          : ARTIST_MESSAGES.loadError,
      );
    } finally {
      setIsLoading(false);
    }
  }, [mbid, nameHint]);

  useEffect(() => {
    loadArtist();
  }, [loadArtist]);

  useCompleteNavigationWhenReady(!isLoading);

  if (isLoading) {
    return <ArtistSkeleton />;
  }

  if (error || !artist) {
    return (
      <main data-testid="artist-page" className={styles.page}>
        <p data-testid="artist-error" className={styles.error} role="alert">
          {error ?? ARTIST_MESSAGES.loadError}
        </p>
      </main>
    );
  }

  return (
    <main data-testid="artist-page" className={styles.page}>
      <ArtistHeader artist={artist} />
      <ArtistTabs activeTab={activeTab} onChange={setActiveTab} />
      <div className={styles.tabContent}>
        {activeTab === "stats" && (
          <SetlistStatsTab mbid={artist.mbid} artist={artist} />
        )}
        {activeTab === "concerts" && (
          <ConcertsTab
            mbid={artist.mbid}
            artistName={artist.name}
            nameHint={nameHint}
          />
        )}
      </div>
    </main>
  );
}
