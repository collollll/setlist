import { NextRequest, NextResponse } from "next/server";
import { fetchArtistDetail } from "@/api/artist-detail";
import { fetchKopisConcerts } from "@/api/kopis";
import { ARTIST_MESSAGES } from "@/types/artist";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ mbid: string }> },
) {
  const { mbid } = await context.params;
  const nameHint = request.nextUrl.searchParams.get("name")?.trim() ?? "";

  if (!process.env.KOPIS_API_KEY) {
    return NextResponse.json({ error: ARTIST_MESSAGES.kopisError }, { status: 500 });
  }

  try {
    let artistName = nameHint;
    // 상세 페이지에서 이미 name 파라미터가 있으면 그 값을 우선 사용해서 KOPIS를 바로 조회한다.
    if (!artistName) {
      const artist = await fetchArtistDetail(mbid, undefined);
      if (!artist) {
        return NextResponse.json({ error: ARTIST_MESSAGES.notFound }, { status: 404 });
      }
      artistName = artist.name;
    }

    const concerts = await fetchKopisConcerts(artistName);
    return NextResponse.json({ concerts });
  } catch {
    return NextResponse.json({ error: ARTIST_MESSAGES.kopisError }, { status: 500 });
  }
}
