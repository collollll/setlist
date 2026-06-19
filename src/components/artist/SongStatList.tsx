import type { SetlistInsights, SongStat } from "@/types/artist";
import styles from "./SongStatList.module.css";

export interface SongStatListProps {
  songs: SongStat[];
}

export function SongStatList({ songs }: SongStatListProps) {
  const maxCount = songs[0]?.playCount ?? 1;

  return (
    <ol data-testid="song-stat-list" className={styles.list}>
      {songs.map((song, index) => (
        <li key={song.name} data-testid={`song-stat-${index}`} className={styles.item}>
          <span className={styles.rank}>{String(index + 1).padStart(2, "0")}</span>
          <div className={styles.body}>
            <div className={styles.row}>
              <span data-testid={`song-name-${index}`} className={styles.name}>
                {song.name}
              </span>
              <span data-testid={`song-meta-${index}`} className={styles.meta}>
                {song.playPercent}% · {song.playCount}개 공연
              </span>
            </div>
            <div className={styles.barTrack} aria-hidden="true">
              <div
                className={styles.barFill}
                style={{ width: `${(song.playCount / maxCount) * 100}%` }}
              />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
