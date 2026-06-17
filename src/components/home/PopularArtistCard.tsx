import { ArtistImageButton } from "@/components/search/ArtistImageButton";
import type { PopularArtistCard } from "@/types/home";

export interface PopularArtistCardItemProps {
  artist: PopularArtistCard;
}

export function PopularArtistCardItem({ artist }: PopularArtistCardItemProps) {
  return (
    <ArtistImageButton
      artist={artist}
      href={`/artist/${encodeURIComponent(artist.mbid)}?name=${encodeURIComponent(artist.name)}`}
      variant="card"
      testIdPrefix="popular-artist"
    />
  );
}
