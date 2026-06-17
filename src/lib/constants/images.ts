export const ARTIST_PLACEHOLDER_IMAGE = "/images/artist-placeholder.svg";

export function withArtistImageFallback(
  imageUrl: string | undefined,
  placeholder = ARTIST_PLACEHOLDER_IMAGE,
): string {
  return imageUrl?.trim() ? imageUrl : placeholder;
}
