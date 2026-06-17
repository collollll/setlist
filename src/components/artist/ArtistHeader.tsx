import { withArtistImageFallback } from "@/lib/constants/images";
import type { ArtistDetail } from "@/types/artist";
import styles from "./ArtistHeader.module.css";

export interface ArtistHeaderProps {
  artist: ArtistDetail;
}

export function ArtistHeader({ artist }: ArtistHeaderProps) {
  const imageSrc = withArtistImageFallback(artist.imageUrl);

  return (
    <section data-testid="artist-header" className={styles.header}>
      <div className={styles.imageWrap}>
        <img
          data-testid="artist-image"
          className={styles.image}
          src={imageSrc}
          alt={artist.name}
          width={220}
          height={220}
        />
      </div>
      <div className={styles.info}>
        <h1 data-testid="artist-name" className={styles.name}>
          {artist.name}
        </h1>
        {(artist.nationality || artist.activePeriod) && (
          <div className={styles.meta}>
            {artist.nationality && (
              <span data-testid="artist-nationality">국적 · {artist.nationality}</span>
            )}
            {artist.activePeriod && (
              <span data-testid="artist-active-period">활동 기간 · {artist.activePeriod}</span>
            )}
          </div>
        )}
        {artist.bio && (
          <p data-testid="artist-bio" className={styles.bio}>
            {artist.bio}
          </p>
        )}
        {artist.genres.length > 0 && (
          <div data-testid="artist-genres" className={styles.tags}>
            {artist.genres.map((genre) => (
              <span key={genre} className={styles.tag}>
                {genre.toUpperCase()}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
