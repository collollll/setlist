import type { ArtistDetail, SetlistInsights } from "@/types/artist";
import styles from "./ArtistInsights.module.css";

export interface ArtistInsightsProps {
  insights: SetlistInsights;
  artist: ArtistDetail;
}

export function ArtistInsights({ insights, artist }: ArtistInsightsProps) {
  return (
    <aside data-testid="artist-insights" className={styles.aside}>
      <section className={styles.block}>
        <h2 className={styles.title}>Setlist Insights</h2>
        <div className={styles.card}>
          <span className={styles.label}>평균 곡 수</span>
          <strong data-testid="insight-avg-songs">
            {insights.averageSongs}곡
          </strong>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>평균 앵콜 수</span>
          <strong data-testid="insight-avg-encores">
            {insights.averageEncores}회
          </strong>
        </div>
        {insights.mostRecentSetlist && (
          <div className={styles.card}>
            <span className={styles.label}>가장 최근 셋리스트</span>
            <strong data-testid="insight-recent">
              {insights.mostRecentSetlist}
            </strong>
          </div>
        )}
      </section>

      {/* <section className={styles.block}>
        <h2 className={styles.title}>Artist Insights</h2>
        {artist.activePeriod && (
          <p>
            <span className={styles.label}>활동 기간</span>
            <span>{artist.activePeriod}</span>
          </p>
        )}
        {artist.genres.length > 0 && (
          <p>
            <span className={styles.label}>장르</span>
            <span>{artist.genres.join(", ")}</span>
          </p>
        )}
      </section> */}
    </aside>
  );
}
