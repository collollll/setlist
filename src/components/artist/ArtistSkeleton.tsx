import styles from "./ArtistSkeleton.module.css";

export function ArtistSkeleton() {
  return (
    <div data-testid="artist-skeleton" className={styles.wrap}>
      <div className={styles.header}>
        <div className={`${styles.block} ${styles.image}`} />
        <div className={styles.info}>
          <div className={`${styles.block} ${styles.lineShort}`} />
          <div className={`${styles.block} ${styles.lineLong}`} />
          <div className={`${styles.block} ${styles.lineMedium}`} />
        </div>
      </div>
      <div className={`${styles.block} ${styles.tabs}`} />
      <div className={`${styles.block} ${styles.content}`} />
    </div>
  );
}
