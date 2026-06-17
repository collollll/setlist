import { describe, expect, it } from "vitest";
import { getSetlistConcertTitle } from "@/lib/search";
import { isInlineSongInfo } from "@/lib/setlist/song-display";

describe("getSetlistConcertTitle", () => {
  it("투어명·페스티벌명을 공연 제목으로 사용한다", () => {
    const title = getSetlistConcertTitle({
      artist: { name: "Green Day" },
      tour: { name: "iHeartRadio ALTer EGO 2026" },
      venue: {
        name: "Kia Forum",
        city: { name: "Inglewood", country: { name: "United States" } },
      },
      eventDate: "2026-01-01",
    });

    expect(title).toBe("iHeartRadio ALTer EGO 2026");
  });

  it("투어가 없으면 공연장·도시를 사용한다", () => {
    const title = getSetlistConcertTitle({
      artist: { name: "Metallica" },
      venue: {
        name: "Puskas Arena",
        city: {
          name: "Budapest",
          country: { name: "Hungary" },
        },
      },
      eventDate: "2024-06-01",
    });

    expect(title).toBe("Puskas Arena, Budapest");
  });
});

describe("isInlineSongInfo", () => {
  it("짧은 데뷔 메모는 인라인 배지로 표시한다", () => {
    expect(isInlineSongInfo("tour debut")).toBe(true);
    expect(isInlineSongInfo("with Billie Joe onstage")).toBe(false);
  });
});
