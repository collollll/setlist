import { NextRequest, NextResponse } from "next/server";
import { fetchArtistSetlistsPage } from "@/api/artist-setlists";
import { ARTIST_MESSAGES } from "@/types/artist";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ mbid: string }> },
) {
  const { mbid } = await context.params;
  const pageParam = request.nextUrl.searchParams.get("page");
  const page = pageParam ? Number.parseInt(pageParam, 10) : 1;

  if (!process.env.SETLIST_API_KEY) {
    return NextResponse.json({ error: ARTIST_MESSAGES.loadError }, { status: 500 });
  }

  try {
    const data = await fetchArtistSetlistsPage(mbid, Number.isFinite(page) ? page : 1);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: ARTIST_MESSAGES.loadError }, { status: 500 });
  }
}
