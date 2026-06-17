import { NextResponse } from "next/server";
import { resolveArtistImageUrl } from "@/api/artist-image";
import { isSetlistRateLimited } from "@/api/setlist-errors";
import { fetchRecentSetlists, fetchRecentSetlistsRanked } from "@/api/home-setlists";
import { withArtistImageFallback } from "@/lib/constants/images";
import { HOME_MESSAGES } from "@/types/home";
import type { PopularSetlistCard } from "@/types/home";

async function buildCards(
  setlists: Awaited<ReturnType<typeof fetchRecentSetlists>>,
): Promise<PopularSetlistCard[]> {
  const cards = await Promise.all(
    setlists.map(async (setlist) => {
      let imageUrl: string | undefined;
      try {
        imageUrl = await resolveArtistImageUrl(setlist.artist);
      } catch {
        imageUrl = undefined;
      }

      return {
        id: setlist.id,
        eventDate: setlist.eventDate,
        artistName: setlist.artist.name,
        venueName: setlist.venue.name,
        cityName: setlist.venue.city.name,
        countryName: setlist.venue.city.country.name,
        imageUrl: withArtistImageFallback(imageUrl),
      };
    }),
  );
  return cards;
}

export async function GET() {
  try {
    const strategy = process.env.HOME_SETLISTS_STRATEGY?.trim().toLowerCase();
    const setlists =
      strategy === "legacy-recent"
        ? await fetchRecentSetlists()
        : await fetchRecentSetlistsRanked();
    if (setlists.length === 0) {
      return NextResponse.json([]);
    }

    const cards = await buildCards(setlists);
    return NextResponse.json(cards);
  } catch (error) {
    console.error("Popular setlists API error:", error);
    if (isSetlistRateLimited(error)) {
      return NextResponse.json(
        { error: HOME_MESSAGES.rateLimited },
        { status: 503 },
      );
    }
    return NextResponse.json({ error: HOME_MESSAGES.loadError }, { status: 500 });
  }
}
