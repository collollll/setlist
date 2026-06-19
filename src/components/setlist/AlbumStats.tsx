"use client";

import { useMemo, useState } from "react";
import type { AlbumStatGroup } from "@/types/setlist";
import styles from "./AlbumStats.module.css";

const CHART_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
];

export interface AlbumStatsProps {
  albumStats: AlbumStatGroup[];
}

function DonutChart({
  stats,
  colors,
  hoveredIndex,
  onHover,
}: {
  stats: AlbumStatGroup[];
  colors: string[];
  hoveredIndex: number | null;
  onHover: (index: number | null) => void;
}) {
  const total = stats.reduce((sum, item) => sum + item.songCount, 0);
  if (total === 0) return null;

  const size = 240;
  const stroke = 40;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className={styles.chartWrap}>
      <svg
        data-testid="album-donut-chart"
        viewBox={`0 0 ${size} ${size}`}
        className={styles.chart}
        role="img"
        aria-label="앨범별 연주 곡 수 도넛 차트"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={stroke}
        />
        {stats.map((item, index) => {
          const fraction = item.songCount / total;
          const dash = fraction * circumference;
          const segment = (
            <circle
              key={item.albumName}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={colors[index]}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              opacity={hoveredIndex === null || hoveredIndex === index ? 1 : 0.35}
              className={styles.chartSegment}
              onMouseEnter={() => onHover(index)}
              onMouseLeave={() => onHover(null)}
            />
          );
          offset += dash;
          return segment;
        })}
      </svg>
      <div className={styles.chartCenter}>
        <strong>{total}</strong>
        <span>곡</span>
      </div>
      {hoveredIndex !== null && (
        <div className={styles.chartTooltip} role="tooltip">
          <strong>{stats[hoveredIndex].albumName}</strong>
          <span>
            {stats[hoveredIndex].songCount}곡 ·{" "}
            {Math.round((stats[hoveredIndex].songCount / total) * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}

export function AlbumStats({ albumStats }: AlbumStatsProps) {
  const chartStats = albumStats.filter((item) => item.songCount > 0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [openAlbums, setOpenAlbums] = useState<Record<string, boolean>>({});

  const colors = useMemo(
    () => chartStats.map((_, index) => CHART_COLORS[index % CHART_COLORS.length]),
    [chartStats],
  );

  if (chartStats.length === 0) {
    return (
      <section data-testid="album-stats" className={styles.section} aria-label="통계">
        <h2 className={styles.heading}>Songs on Albums</h2>
        <p data-testid="album-stats-empty" className={styles.emptyState} role="status">
          표시할 통계가 없습니다
        </p>
      </section>
    );
  }

  const toggleAlbum = (albumName: string) => {
    setOpenAlbums((prev) => ({ ...prev, [albumName]: !prev[albumName] }));
  };

  return (
    <section data-testid="album-stats" className={styles.section} aria-label="통계">
      <h2 className={styles.heading}>Songs on Albums</h2>
      <div className={styles.layout}>
        {chartStats.length >= 1 && (
          <DonutChart
            stats={chartStats}
            colors={colors}
            hoveredIndex={hoveredIndex}
            onHover={setHoveredIndex}
          />
        )}
        <ul className={styles.groups}>
          {chartStats.map((group, index) => {
            const isOpen = Boolean(openAlbums[group.albumName]);
            return (
              <li
                key={group.albumName}
                data-testid={`album-group-${group.albumName}`}
                className={hoveredIndex === index ? styles.groupHovered : undefined}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <button
                  type="button"
                  className={styles.groupHeader}
                  aria-expanded={isOpen}
                  onClick={() => toggleAlbum(group.albumName)}
                >
                  <span className={styles.groupTitle}>
                    <span
                      className={styles.colorDot}
                      style={{ backgroundColor: colors[index] }}
                      aria-hidden="true"
                    />
                    <strong data-testid={`album-name-${group.albumName}`}>{group.albumName}</strong>
                  </span>
                  <span data-testid={`album-count-${group.albumName}`} className={styles.groupCount}>
                    {group.songCount}
                  </span>
                </button>
                {isOpen && (
                  <ul
                    data-testid={`album-songs-${group.albumName}`}
                    className={styles.songList}
                  >
                    {group.songs.map((song) => (
                      <li key={song}>{song}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
