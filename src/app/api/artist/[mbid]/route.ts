import { NextRequest, NextResponse } from "next/server";
import { fetchArtistDetail } from "@/api/artist-detail";
import { withArtistImageFallback } from "@/lib/constants/images";
import { ARTIST_MESSAGES } from "@/types/artist";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ mbid: string }> },
) {
  const { mbid } = await context.params;
  const nameHint = request.nextUrl.searchParams.get("name") ?? undefined;

  if (!process.env.SETLIST_API_KEY) {
    return NextResponse.json({ error: ARTIST_MESSAGES.loadError }, { status: 500 });
  }

  try {
    const artist = await fetchArtistDetail(mbid, nameHint);
    if (!artist) {
      return NextResponse.json({ error: ARTIST_MESSAGES.notFound }, { status: 404 });
    }

    return NextResponse.json({
      ...artist,
      imageUrl: withArtistImageFallback(artist.imageUrl),
    });
  } catch {
    return NextResponse.json({ error: ARTIST_MESSAGES.loadError }, { status: 500 });
  }
}
