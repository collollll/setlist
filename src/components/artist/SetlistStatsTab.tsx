"use client";

import { useCallback, useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/search/LoadingSpinner";
import { fetchArtistStats } from "@/lib/artist/client";
import { useUrlSearchState } from "@/lib/navigation/useUrlSearchState";
import {
  ARTIST_MESSAGES,
  PERIOD_FILTER_OPTIONS,
  type ArtistDetail,
  type ArtistStatsResponse,
  type PeriodFilterId,
} from "@/types/artist";
import { ArtistInsights } from "./ArtistInsights";
import { SongStatList } from "./SongStatList";
import styles from "./SetlistStatsTab.module.css";

const STATS_POLL_MS = 3_000;
const VALID_PERIODS = new Set<PeriodFilterId>(["all", "1y", "6m", "3m"]);

export interface SetlistStatsTabProps {
  mbid: string;
  artist: ArtistDetail;
}

function parsePeriod(value: string | null): PeriodFilterId {
  if (value && VALID_PERIODS.has(value as PeriodFilterId)) {
    return value as PeriodFilterId;
  }
  return "3m";
}

export function SetlistStatsTab({ mbid, artist }: SetlistStatsTabProps) {
  const { getParam, setParam } = useUrlSearchState();
  const period = parsePeriod(getParam("period"));
  const tour = getParam("tour");
  const [stats, setStats] = useState<ArtistStatsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStats = useCallback(async (options?: { silent?: boolean }) => {
    const silent = options?.silent ?? false;
    if (silent) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);
    try {
      const data = await fetchArtistStats(mbid, period, tour);
      setStats(data);
    } catch {
      if (!silent) {
        setStats(null);
        setError(ARTIST_MESSAGES.loadError);
      }
    } finally {
      if (silent) {
        setIsRefreshing(false);
      } else {
        setIsLoading(false);
      }
    }
  }, [mbid, period, tour]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    if (
      !stats
      || isLoading
      || error
      || isRefreshing
      || stats.totalSetlistCount <= stats.analyzedSetlistCount
    ) {
      return;
    }

    const timer = setTimeout(() => {
      void loadStats({ silent: true });
    }, STATS_POLL_MS);

    return () => clearTimeout(timer);
  }, [error, isLoading, isRefreshing, loadStats, stats]);

  const handlePeriodChange = (next: PeriodFilterId) => {
    setParam("period", next === "3m" ? null : next);
  };

  const handleTourChange = (next: string | null) => {
    setParam("tour", next);
  };

  const handleReset = () => {
    setParam("period", null);
    setParam("tour", null);
  };

  const tours = stats?.tours ?? [];
  const today = new Date();
  const start = new Date(today);
  if (period === "3m") start.setMonth(start.getMonth() - 3);
  if (period === "6m") start.setMonth(start.getMonth() - 6);
  if (period === "1y") start.setFullYear(start.getFullYear() - 1);
  const rangeLabel =
    period === "all"
      ? "전체 기간"
      : `${start.toISOString().slice(0, 10)} ~ ${today.toISOString().slice(0, 10)}`;

  return (
    <div data-testid="setlist-stats-tab" className={styles.wrap}>
      <div className={styles.filters}>
        <div data-testid="period-filter" className={styles.periodFilter}>
          <span className={styles.filterLabel}>기간</span>
          <div className={styles.filterGroup}>
            {PERIOD_FILTER_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                data-testid={`period-filter-${option.id}`}
                className={`${styles.filterButton} ${
                  period === option.id ? styles.filterButtonActive : ""
                }`}
                onClick={() => handlePeriodChange(option.id)}
                disabled={isLoading}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className={styles.periodRange} data-testid="period-range">
            <span className={styles.periodRangeIcon} aria-hidden>
              📅
            </span>
            {rangeLabel}
          </p>
        </div>
        <label className={styles.tourFilter}>
          <span className={styles.filterLabel}>투어</span>
          <select
            data-testid="tour-filter"
            value={tour ?? ""}
            onChange={(e) => handleTourChange(e.target.value || null)}
            disabled={isLoading}
          >
            <option value="">전체</option>
            {tours.length === 0 ? (
              <option value="" disabled>
                (없음)
              </option>
            ) : (
              tours.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))
            )}
          </select>
        </label>
        <button
          type="button"
          data-testid="stats-filter-reset"
          className={styles.resetButton}
          onClick={handleReset}
          disabled={isLoading}
        >
          필터 초기화
        </button>
      </div>

      {isLoading && (
        <div data-testid="stats-skeleton" className={styles.loading}>
          <LoadingSpinner label="통계를 불러오는 중" testId="stats-loading" />
        </div>
      )}

      {!isLoading && error && (
        <p data-testid="stats-error" className={styles.message} role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && stats && stats.songs.length === 0 && (
        <p data-testid="stats-empty" className={styles.message} role="status">
          {ARTIST_MESSAGES.noStats}
        </p>
      )}

      {!isLoading && !error && stats && stats.songs.length > 0 && (
        <div className={styles.grid}>
          <section className={styles.main}>
            <h2 className={styles.heading}>가장 많이 연주된 곡</h2>
            {stats.analyzedSetlistCount > 0 && (
              <p className={styles.scope} data-testid="stats-scope" aria-live="polite">
                {stats.analyzedSetlistCount}개 공연 분석 완료
                {stats.totalSetlistCount > stats.analyzedSetlistCount
                  ? ` (전체 ${stats.totalSetlistCount}개 중)`
                  : ""}
                {isRefreshing ? " · 추가 수집 중..." : ""}
              </p>
            )}
            <SongStatList songs={stats.songs.slice(0, 20)} />
          </section>
          <ArtistInsights insights={stats.insights} artist={artist} />
        </div>
      )}
    </div>
  );
}
