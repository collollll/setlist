import { NextResponse } from "next/server";
import { fetchSetlistDetail } from "@/api/setlist-detail";
import { SETLIST_MESSAGES } from "@/types/setlist";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  if (!process.env.SETLIST_API_KEY) {
    return NextResponse.json({ error: SETLIST_MESSAGES.loadError }, { status: 500 });
  }

  try {
    const detail = await fetchSetlistDetail(decodeURIComponent(id));
    if (!detail) {
      return NextResponse.json({ error: SETLIST_MESSAGES.notFound }, { status: 404 });
    }
    return NextResponse.json(detail);
  } catch {
    return NextResponse.json({ error: SETLIST_MESSAGES.loadError }, { status: 500 });
  }
}
