import { NextRequest, NextResponse } from "next/server";
import { fetchPopularArtists } from "@/api/home-artists";
import { withArtistImageFallback } from "@/lib/constants/images";
import { POPULAR_ARTISTS_MAX } from "@/types/home";
import type { PopularArtistCard } from "@/types/home";

export async function GET(request: NextRequest) {
  const limitParam = request.nextUrl.searchParams.get("limit");
  const parsed = limitParam ? Number.parseInt(limitParam, 10) : POPULAR_ARTISTS_MAX;
  const limit = Number.isFinite(parsed)
    ? Math.min(POPULAR_ARTISTS_MAX, Math.max(1, parsed))
    : POPULAR_ARTISTS_MAX;

  try {
    const artists = await fetchPopularArtists(limit);
    const cards: PopularArtistCard[] = artists.map((artist) => ({
      mbid: artist.mbid,
      name: artist.name,
      imageUrl: withArtistImageFallback(artist.imageUrl),
    }));

    return NextResponse.json(cards);
  } catch {
    return NextResponse.json({ error: "load failed" }, { status: 500 });
  }
}
