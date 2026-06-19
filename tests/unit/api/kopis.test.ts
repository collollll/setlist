import { describe, expect, it } from "vitest";
import { isPopularMusicGenre, parseKopisXml } from "@/api/kopis";

describe("KOPIS API 파싱", () => {
  it("공연 목록 XML을 파싱한다", () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<dbs>
  <db>
    <mt20id>PF001</mt20id>
    <prfnm>아리아나 그란데(Ariana Grande)</prfnm>
    <fcltynm>고척스카이돔</fcltynm>
    <prfpdfrom>2025.06.10</prfpdfrom>
    <prfpdto>2025.06.10</prfpdto>
    <genrenm>대중음악</genrenm>
  </db>
</dbs>`;

    const concerts = parseKopisXml(xml);
    expect(concerts).toHaveLength(1);
    expect(concerts[0].title).toBe("아리아나 그란데(Ariana Grande)");
    expect(concerts[0].startDate).toBe("2025-06-10");
    expect(concerts[0].venue).toBe("고척스카이돔");
  });

  it("대중음악 장르만 포함한다", () => {
    const xml = `<db><mt20id>1</mt20id><prfnm>윤도현</prfnm><fcltynm>홀</fcltynm><prfpdfrom>2024.01.01</prfpdfrom><prfpdto>2024.01.01</prfpdto><genrenm>서양음악(클래식)</genrenm></db>
<db><mt20id>2</mt20id><prfnm>윤도현 밴드</prfnm><fcltynm>돔</fcltynm><prfpdfrom>2024.02.01</prfpdfrom><prfpdto>2024.02.01</prfpdto><genrenm>대중음악</genrenm></db>`;
    const concerts = parseKopisXml(xml);
    expect(concerts).toHaveLength(1);
    expect(concerts[0].title).toBe("윤도현 밴드");
  });

  it("isPopularMusicGenre는 대중 장르를 판별한다", () => {
    expect(isPopularMusicGenre("대중음악")).toBe(true);
    expect(isPopularMusicGenre("서양음악(클래식)")).toBe(false);
  });

  it("HTML 엔티티를 디코딩한다", () => {
    const xml = `<db><mt20id>PF002</mt20id><prfnm>Coldplay &amp; Oasis</prfnm><fcltynm>홀</fcltynm><prfpdfrom>2024.01.01</prfpdfrom><prfpdto>2024.01.01</prfpdto></db>`;
    const concerts = parseKopisXml(xml);
    expect(concerts[0].title).toBe("Coldplay & Oasis");
  });
});
