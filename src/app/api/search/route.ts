import { NextRequest, NextResponse } from "next/server";
import { isSetlistNotFound, isSetlistRateLimited } from "@/api/setlist-errors";
import { searchByArtistNamePage } from "@/api/setlist";
import { isValidSearchQuery } from "@/lib/search";
import { SEARCH_MESSAGES } from "@/types/search";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  const pageParam = request.nextUrl.searchParams.get("page");
  const page = pageParam ? Number.parseInt(pageParam, 10) : 1;

  if (!isValidSearchQuery(query)) {
    return NextResponse.json(
      { error: "검색어를 입력해주세요" },
      { status: 400 },
    );
  }

  if (!process.env.SETLIST_API_KEY) {
    return NextResponse.json(
      { error: "SETLIST_API_KEY가 설정되지 않았습니다" },
      { status: 500 },
    );
  }

  try {
    const result = await searchByArtistNamePage(query, Number.isFinite(page) ? page : 1);

    return NextResponse.json({
      artists: result.artists,
      setlists: result.setlists,
      filterBaseSetlists: result.filterBaseSetlists,
      total: result.total,
      totalPages: result.totalPages,
      page: result.page,
    });
  } catch (error) {
    console.error("Search API error:", error);
    if (isSetlistNotFound(error)) {
      return NextResponse.json({
        artists: [],
        setlists: [],
        filterBaseSetlists: [],
        total: 0,
        totalPages: 1,
        page: 1,
      });
    }
    if (isSetlistRateLimited(error)) {
      return NextResponse.json({ error: SEARCH_MESSAGES.rateLimited }, { status: 503 });
    }
    const detail = error instanceof Error ? error.message : "unknown";
    return NextResponse.json(
      { error: SEARCH_MESSAGES.apiError, detail },
      { status: 500 },
    );
  }
}
