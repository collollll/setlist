import { NextRequest, NextResponse } from "next/server";
import { resolveArtistImageUrl } from "@/api/artist-image";
import { withArtistImageFallback } from "@/lib/constants/images";

export async function GET(request: NextRequest) {
  const mbid = request.nextUrl.searchParams.get("mbid")?.trim() ?? "";
  const name = request.nextUrl.searchParams.get("name")?.trim() ?? "";

  if (!mbid && !name) {
    return NextResponse.json({ error: "mbid 또는 name이 필요합니다" }, { status: 400 });
  }

  try {
    const imageUrl = await resolveArtistImageUrl({ mbid, name });
    return NextResponse.json({ imageUrl: withArtistImageFallback(imageUrl) });
  } catch {
    return NextResponse.json(
      { imageUrl: withArtistImageFallback(undefined) },
      { status: 200 },
    );
  }
}
