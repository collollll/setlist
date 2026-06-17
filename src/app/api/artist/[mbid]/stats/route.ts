import { NextRequest, NextResponse } from "next/server";
import { isSetlistRateLimited } from "@/api/setlist-errors";
import { fetchArtistStats } from "@/api/artist-stats";
import { ARTIST_MESSAGES, type PeriodFilterId } from "@/types/artist";

const VALID_PERIODS: PeriodFilterId[] = ["all", "1y", "6m", "3m"];

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ mbid: string }> },
) {
  const { mbid } = await context.params;
  const periodParam = request.nextUrl.searchParams.get("period") ?? "3m";
  const tour = request.nextUrl.searchParams.get("tour");
  const period = VALID_PERIODS.includes(periodParam as PeriodFilterId)
    ? (periodParam as PeriodFilterId)
    : "3m";

  if (!process.env.SETLIST_API_KEY) {
    return NextResponse.json({ error: ARTIST_MESSAGES.loadError }, { status: 500 });
  }

  try {
    const stats = await fetchArtistStats(mbid, period, tour);
    return NextResponse.json(stats);
  } catch (error) {
    if (isSetlistRateLimited(error)) {
      return NextResponse.json({ error: ARTIST_MESSAGES.rateLimited }, { status: 503 });
    }
    return NextResponse.json({ error: ARTIST_MESSAGES.loadError }, { status: 500 });
  }
}
