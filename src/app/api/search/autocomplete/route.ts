import { NextRequest, NextResponse } from "next/server";
import { searchAutocomplete } from "@/api/setlist";
import { AUTOCOMPLETE_MIN_LENGTH } from "@/types/search";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (query.length < AUTOCOMPLETE_MIN_LENGTH) {
    return NextResponse.json([]);
  }

  try {
    const artists = await searchAutocomplete(query);
    return NextResponse.json(artists);
  } catch {
    return NextResponse.json([], { status: 500 });
  }
}
