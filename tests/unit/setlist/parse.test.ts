import { describe, expect, it } from "vitest";
import { normalizeAlbumName } from "@/lib/setlist/album-normalize";
import { computeAlbumStats, countPlayedSongs, parseSetlistSets } from "@/lib/setlist/parse";

describe("parseSetlistSets", () => {
  it("연주 순서와 앙코르·테이프·커버를 파싱한다", () => {
    const { sets } = parseSetlistSets([
      {
        name: "Acoustic Set",
        encore: 0,
        song: [
          { name: "Song A" },
          { name: "Intro", tape: true },
          { name: "Cover Song", cover: { name: "The Beatles" } },
          { name: "Guest Song", with: { name: "Guest Artist" }, info: "tour debut" },
        ],
      },
      {
        encore: 1,
        song: { name: "Encore Song" },
      },
    ]);

    expect(sets).toHaveLength(2);
    expect(sets[0].isEncore).toBe(false);
    expect(sets[0].setName).toBe("Acoustic Set");
    expect(sets[1].isEncore).toBe(true);
    expect(sets[1].setName).toBe("Encore");
    expect(sets[0].songs[0].order).toBe(1);
    expect(sets[0].songs[1].isTape).toBe(true);
    expect(sets[0].songs[1].order).toBeNull();
    expect(sets[0].songs[2].isCover).toBe(true);
    expect(sets[0].songs[3].info).toBe("tour debut");
    expect(sets[1].songs[0].order).toBe(4);
    expect(countPlayedSongs(sets)).toBe(4);
  });

  it("본무대 기본 라벨은 붙이지 않는다", () => {
    const { sets } = parseSetlistSets([
      {
        encore: 0,
        song: [{ name: "Song A" }],
      },
    ]);

    expect(sets[0].setName).toBeUndefined();
  });
});

describe("computeAlbumStats", () => {
  it("앨범별로 곡을 묶고 테이프·커버·앨범 미확인 곡은 제외한다", () => {
    const { sets } = parseSetlistSets([
      {
        song: [
          { name: "A" },
          { name: "B" },
          { name: "Intro", tape: true },
          { name: "Cover", cover: { name: "Other Artist" } },
        ],
      },
    ]);

    sets[0].songs[0].albumName = "Parachutes (Deluxe Edition)";
    sets[0].songs[1].albumName = "Parachutes";

    const stats = computeAlbumStats(sets);
    expect(stats).toHaveLength(1);
    expect(stats[0].albumName).toBe("Parachutes");
    expect(stats[0].songCount).toBe(2);
  });
});

describe("normalizeAlbumName", () => {
  it("deluxe 등 에디션 접미사를 제거한다", () => {
    expect(normalizeAlbumName("72 Seasons (Deluxe Edition)")).toBe("72 Seasons");
    expect(normalizeAlbumName("Hardwired... to Self-Destruct - Deluxe")).toBe(
      "Hardwired... to Self-Destruct",
    );
  });
});
