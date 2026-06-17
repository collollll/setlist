import { formatWithArtistLabel, isInlineSongInfo } from "@/lib/setlist/song-display";
import { countPlayedSongs } from "@/lib/setlist/parse";
import type { SetlistSongSet } from "@/types/setlist";
import styles from "./SetlistSongs.module.css";

export interface SetlistSongsProps {
  sets: SetlistSongSet[];
  duration?: string;
}

function formatOrder(order: number): string {
  return String(order).padStart(2, "0");
}

export function SetlistSongs({ sets, duration }: SetlistSongsProps) {
  const playedCount = countPlayedSongs(sets);
  const hasEncore = sets.some((set) => set.isEncore);

  return (
    <section data-testid="setlist-songs" className={styles.section} aria-label="Setlist">
      <div className={styles.sectionHeader}>
        <h2 className={styles.heading}>Setlist</h2>
        <span data-testid="setlist-song-count" className={styles.countBadge}>
          {playedCount}곡{duration ? ` · ${duration}` : ""}
        </span>
      </div>

      <ol className={styles.list}>
        {sets.length === 0 ? (
          <li data-testid="setlist-songs-empty" className={styles.emptyState} role="status">
            아직 셋리스트가 등록되지 않았습니다
          </li>
        ) : (
          sets.map((set, setIndex) => (
          <li
            key={`set-${setIndex}`}
            className={set.isEncore && hasEncore ? styles.encoreBlock : undefined}
          >
            {set.isEncore && set.setName && (
              <p data-testid={`set-label-${setIndex}`} className={styles.encoreLabel}>
                {set.setName}
              </p>
            )}
            {!set.isEncore && set.setName && (
              <p data-testid={`set-label-${setIndex}`} className={styles.setLabel}>
                {set.setName}
              </p>
            )}
            <ul className={styles.songs}>
              {set.songs.map((song) => {
                const songKey = `${song.order ?? "tape"}-${song.name}`;
                const inlineInfo = song.info && isInlineSongInfo(song.info) ? song.info : null;
                const blockInfo = song.info && !isInlineSongInfo(song.info) ? song.info : null;

                return (
                  <li
                    key={songKey}
                    data-testid={`song-item-${songKey}`}
                    className={song.isTape ? styles.tapeSong : undefined}
                  >
                    <span
                      data-testid={`song-order-${songKey}`}
                      className={styles.order}
                      aria-hidden={song.isTape}
                    >
                      {song.isTape ? (
                        <span className={styles.tapeIcon} title="테이프" aria-label="테이프">
                          📼
                        </span>
                      ) : (
                        formatOrder(song.order!)
                      )}
                    </span>
                    <span data-testid={`song-name-${songKey}`} className={styles.name}>
                      <span className={styles.titleLine}>
                        <span className={styles.songTitle}>{song.name}</span>
                        {song.isTape && (
                          <span data-testid={`song-tape-${songKey}`} className={styles.subtleBadge}>
                            테이프
                          </span>
                        )}
                        {inlineInfo && (
                          <span data-testid={`song-info-${songKey}`} className={styles.subtleBadge}>
                            {inlineInfo}
                          </span>
                        )}
                      </span>
                      {song.isCover && song.coverArtist && (
                        <span data-testid={`song-cover-${songKey}`} className={styles.songMeta}>
                          커버 · {song.coverArtist}
                        </span>
                      )}
                      {song.withArtist && (
                        <span data-testid={`song-with-${songKey}`} className={styles.songMeta}>
                          {formatWithArtistLabel(song.withArtist)}
                        </span>
                      )}
                      {blockInfo && (
                        <span data-testid={`song-info-block-${songKey}`} className={styles.songMeta}>
                          {blockInfo}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
          ))
        )}
      </ol>
    </section>
  );
}
