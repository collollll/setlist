"use client";

import { useCallback, useEffect, useState } from "react";
import { AlbumStats } from "@/components/setlist/AlbumStats";
import { SetlistDetailHeader } from "@/components/setlist/SetlistDetailHeader";
import { SetlistDetailMeta } from "@/components/setlist/SetlistDetailMeta";
import { SetlistDetailSidebar } from "@/components/setlist/SetlistDetailSidebar";
import { SetlistSongs } from "@/components/setlist/SetlistSongs";
import { useCompleteNavigationWhenReady } from "@/lib/navigation/useCompleteNavigationWhenReady";
import { SETLIST_MESSAGES, type SetlistDetailResponse } from "@/types/setlist";
import styles from "./SetlistPageContent.module.css";

export interface SetlistPageContentProps {
  setlistId: string;
}

export function SetlistPageContent({ setlistId }: SetlistPageContentProps) {
  const [detail, setDetail] = useState<SetlistDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDetail = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/setlist/${encodeURIComponent(setlistId)}`);
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? SETLIST_MESSAGES.loadError);
      }
      const data = (await res.json()) as SetlistDetailResponse;
      setDetail(data);
    } catch (loadError) {
      setDetail(null);
      setError(
        loadError instanceof Error ? loadError.message : SETLIST_MESSAGES.loadError,
      );
    } finally {
      setIsLoading(false);
    }
  }, [setlistId]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  useCompleteNavigationWhenReady(!isLoading);

  if (isLoading) {
    return (
      <div data-testid="setlist-page-loading" className={styles.page}>
        <div data-testid="setlist-concert-skeleton" className={styles.skeletonCard} />
        <div data-testid="setlist-songs-skeleton" className={styles.skeletonBlock} />
      </div>
    );
  }

  if (error || !detail) {
    return (
      <div data-testid="setlist-page-error" className={styles.page}>
        <p role="alert">{error ?? SETLIST_MESSAGES.notFound}</p>
      </div>
    );
  }

  return (
    <div data-testid="setlist-page" className={styles.page}>
      <SetlistDetailHeader setlist={detail.setlist} />

      <div className={styles.mainGrid}>
        <div className={styles.mainColumn}>
          <SetlistDetailMeta setlist={detail.setlist} />
          <SetlistSongs sets={detail.sets} duration={detail.duration} />
          <AlbumStats albumStats={detail.albumStats} />
        </div>

        <SetlistDetailSidebar
          setlist={detail.setlist}
          startTime={detail.startTime}
          endTime={detail.endTime}
          duration={detail.duration}
          info={detail.info}
        />
      </div>
    </div>
  );
}
