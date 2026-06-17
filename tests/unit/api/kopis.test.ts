import { describe, expect, it } from "vitest";
import { parseKopisXml } from "@/api/kopis";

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
  </db>
</dbs>`;

    const concerts = parseKopisXml(xml);
    expect(concerts).toHaveLength(1);
    expect(concerts[0].title).toBe("아리아나 그란데(Ariana Grande)");
    expect(concerts[0].startDate).toBe("2025-06-10");
    expect(concerts[0].venue).toBe("고척스카이돔");
  });

  it("HTML 엔티티를 디코딩한다", () => {
    const xml = `<db><mt20id>PF002</mt20id><prfnm>Coldplay &amp; Oasis</prfnm><fcltynm>홀</fcltynm><prfpdfrom>2024.01.01</prfpdfrom><prfpdto>2024.01.01</prfpdto></db>`;
    const concerts = parseKopisXml(xml);
    expect(concerts[0].title).toBe("Coldplay & Oasis");
  });
});
