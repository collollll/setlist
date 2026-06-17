import type { Artist, Setlist } from "@/types/search";

export const mockArtists: Artist[] = [
  { mbid: "a1", name: "Coldplay", imageUrl: "https://example.com/coldplay.jpg" },
  { mbid: "a2", name: "Cold", imageUrl: undefined },
  { mbid: "a3", name: "The Beatles", imageUrl: "https://example.com/beatles.jpg" },
  { mbid: "a4", name: "Beatles Tribute", imageUrl: undefined },
  { mbid: "a5", name: "Taylor Swift", imageUrl: "https://example.com/taylor.jpg" },
  { mbid: "a6", name: "Taylor", imageUrl: undefined },
];

export const mockSetlists: Setlist[] = [
  {
    id: "s1",
    eventDate: "2024-06-15",
    artist: { mbid: "a1", name: "Coldplay" },
    venue: {
      name: "Wembley Stadium",
      city: { name: "London", country: { name: "United Kingdom", code: "GB" } },
    },
    tour: { name: "Music of the Spheres" },
  },
  {
    id: "s2",
    eventDate: "2023-03-10",
    artist: { mbid: "a1", name: "Coldplay" },
    venue: {
      name: "Tokyo Dome",
      city: { name: "Tokyo", country: { name: "Japan", code: "JP" } },
    },
    tour: { name: "Music of the Spheres" },
  },
  {
    id: "s3",
    eventDate: "2022-11-20",
    artist: { mbid: "a1", name: "Coldplay" },
    venue: {
      name: "Madison Square Garden",
      city: { name: "New York", country: { name: "United States", code: "US" } },
    },
  },
  {
    id: "s4",
    eventDate: "2024-01-05",
    artist: { mbid: "a1", name: "Coldplay" },
    venue: {
      name: "Wembley Stadium",
      city: { name: "London", country: { name: "United Kingdom", code: "GB" } },
    },
  },
];

export function createManyAutocompleteArtists(count: number): Artist[] {
  return Array.from({ length: count }, (_, i) => ({
    mbid: `auto-${i}`,
    name: `Artist ${i}`,
  }));
}
