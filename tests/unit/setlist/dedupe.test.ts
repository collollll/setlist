import { describe, expect, it } from "vitest";
import {
  dedupeSetlistsSemantically,
  haveIdenticalSongSignatures,
} from "@/lib/setlist/dedupe";
import type { Setlist } from "@/types/search";

const baseSetlist = (id: string): Setlist => ({
  id,
  eventDate: "2024-06-15",
  artist: { mbid: "a1", name: "Coldplay" },
  venue: {
    name: "Stadium",
    city: { name: "Seoul", country: { name: "South Korea", code: "KR" } },
  },
  tour: { name: "Tour A" },
});

describe("dedupeSetlistsSemantically", () => {
  it("메타데이터가 같으면 하나만 남긴다", () => {
    const result = dedupeSetlistsSemantically([baseSetlist("s1"), baseSetlist("s2")]);
    expect(result).toHaveLength(1);
  });

  it("곡 목록이 다르면 둘 다 유지한다", () => {
    const signatures = new Map([
      ["s1", { count: 2, names: ["A", "B"] }],
      ["s2", { count: 3, names: ["A", "B", "C"] }],
    ]);
    const result = dedupeSetlistsSemantically(
      [baseSetlist("s1"), baseSetlist("s2")],
      signatures,
    );
    expect(result).toHaveLength(2);
  });
});

describe("haveIdenticalSongSignatures", () => {
  it("곡 목록이 같으면 true", () => {
    expect(
      haveIdenticalSongSignatures(
        { count: 2, names: ["Yellow", "Clocks"] },
        { count: 2, names: ["Yellow", "Clocks"] },
      ),
    ).toBe(true);
  });
});
