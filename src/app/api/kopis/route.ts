import { NextRequest, NextResponse } from "next/server";

const KOPIS_API_BASE = "https://www.kopis.or.kr/openApi/restful/pblprfr";

function decodeXmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function getTagValues(xml: string, tag: string): string[] {
  const pattern = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "g");
  const values: string[] = [];
  let match = pattern.exec(xml);
  while (match) {
    const value = decodeXmlEntities(
      match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim(),
    );
    if (value) values.push(value);
    match = pattern.exec(xml);
  }
  return values;
}

function toStatus(startRaw: string, endRaw: string): "ongoing" | "upcoming" | "past" {
  const start = new Date(startRaw.replace(/\./g, "-"));
  const end = new Date((endRaw || startRaw).replace(/\./g, "-"));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  if (today >= start && today <= end) return "ongoing";
  if (today < start) return "upcoming";
  return "past";
}

export async function GET(request: NextRequest) {
  const keyword = request.nextUrl.searchParams.get("keyword")?.trim() || "콜드플레이";
  const apiKey = process.env.KOPIS_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "KOPIS_API_KEY is not configured" }, { status: 500 });
  }

  try {
    const params = new URLSearchParams({
      service: apiKey,
      stdate: "20000101",
      eddate: "20301231",
      shprfnm: keyword,
      cpage: "1",
      rows: "100",
    });
    const res = await fetch(`${KOPIS_API_BASE}?${params.toString()}`);
    if (!res.ok) {
      return NextResponse.json({ error: `KOPIS HTTP ${res.status}` }, { status: 502 });
    }

    const xml = await res.text();
    const returnCode = xml.match(/<returncode>([^<]+)<\/returncode>/)?.[1];
    const errMsg = xml.match(/<errmsg>([^<]+)<\/errmsg>/)?.[1];
    if (returnCode && returnCode !== "00") {
      return NextResponse.json(
        { error: `KOPIS error ${returnCode}: ${errMsg ?? "unknown"}` },
        { status: 502 },
      );
    }

    const ids = getTagValues(xml, "mt20id");
    const titles = getTagValues(xml, "prfnm");
    const venues = getTagValues(xml, "fcltynm");
    const starts = getTagValues(xml, "prfpdfrom");
    const ends = getTagValues(xml, "prfpdto");
    const posters = getTagValues(xml, "poster");

    const count = Math.min(ids.length, titles.length);
    const concerts = [];
    for (let i = 0; i < count; i += 1) {
      concerts.push({
        id: ids[i] ?? `row-${i}`,
        title: titles[i] ?? "",
        venue: venues[i] ?? "-",
        startDate: (starts[i] ?? "").replace(/\./g, "-"),
        endDate: (ends[i] ?? starts[i] ?? "").replace(/\./g, "-"),
        posterUrl: posters[i] ?? "",
        status: toStatus(starts[i] ?? "", ends[i] ?? starts[i] ?? ""),
      });
    }

    return NextResponse.json({ keyword, concerts });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "unknown error" },
      { status: 500 },
    );
  }
}

