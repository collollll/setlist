import type { PopularArtistCard, PopularSetlistCard } from "@/types/home";

export const mockPopularSetlists: PopularSetlistCard[] = [
  {
    id: "ps1",
    eventDate: "2024-06-15",
    artistName: "Radiohead",
    venueName: "Wembley Stadium",
    cityName: "London",
    countryName: "United Kingdom",
    imageUrl: "https://example.com/radiohead.jpg",
  },
  {
    id: "ps2",
    eventDate: "2024-05-10",
    artistName: "Daft Punk",
    venueName: "Coachella",
    cityName: "Indio",
    countryName: "United States",
  },
];

export const mockPopularArtists: PopularArtistCard[] = [
  { mbid: "a1", name: "Radiohead", imageUrl: "https://example.com/radiohead.jpg" },
  { mbid: "a2", name: "Daft Punk" },
];
