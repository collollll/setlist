import { test, expect } from "@playwright/test";

test.describe("검색창 E2E", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("TC-SRCH-001 — 검색창 초기 표시", async ({ page }) => {
    await expect(page.getByTestId("search-input")).toBeVisible();
    await expect(page.getByTestId("search-button")).toHaveText("검색");
    await expect(page.getByPlaceholder("아티스트나 공연장을 검색해 보세요")).toBeVisible();
  });

  test("TC-SRCH-006 — 검색 버튼 클릭으로 검색 실행", async ({ page }) => {
    await page.getByTestId("search-input").fill("Coldplay");
    await page.getByTestId("search-button").click();

    await expect(page.getByTestId("search-results")).toBeVisible();
    await expect(page.getByTestId("artist-buttons")).toBeVisible();
  });

  test("TC-SRCH-007 — Enter 키로 검색 실행", async ({ page }) => {
    await page.getByTestId("search-input").fill("Coldplay");
    await page.getByTestId("search-input").press("Enter");

    await expect(page.getByTestId("search-results")).toBeVisible();
  });

  test("TC-SRCH-008 — 검색 결과 없음 메시지", async ({ page }) => {
    await page.getByTestId("search-input").fill("zzzznonexistentartist12345");
    await page.getByTestId("search-button").click();

    await expect(page.getByTestId("search-no-results")).toHaveText("검색 결과가 없습니다");
    await expect(page.getByTestId("artist-buttons")).toHaveCount(0);
  });

  test("TC-SRCH-009 — 빈 문자열 검색", async ({ page }) => {
    await page.getByTestId("search-button").click();

    await expect(page.getByTestId("search-hint")).toHaveText("검색어를 입력해주세요");
    await expect(page.getByTestId("search-results")).toHaveCount(0);
  });

  test("TC-SRCH-017 — 아티스트 버튼 클릭 시 페이지 이동", async ({ page }) => {
    await page.getByTestId("search-input").fill("Coldplay");
    await page.getByTestId("search-button").click();

    await page.getByTestId("artist-button-a1").click();
    await expect(page).toHaveURL(/\/artist\/a1/);
  });

  test("TC-SRCH-021 — 공연 클릭 시 셋리스트 상세 이동", async ({ page }) => {
    await page.getByTestId("search-input").fill("Coldplay");
    await page.getByTestId("search-button").click();

    await page.getByTestId("setlist-link-s1").click();
    await expect(page).toHaveURL(/\/setlist\/s1/);
  });

  test("TC-SRCH-028 — 나라 필터 적용", async ({ page }) => {
    await page.getByTestId("search-input").fill("Coldplay");
    await page.getByTestId("search-button").click();

    await page.getByTestId("filter-button-country").click();
    await page.getByTestId("filter-option-country-Japan").click();

    await expect(page.getByTestId("setlist-item-s2")).toBeVisible();
    await expect(page.getByTestId("setlist-item-s1")).toHaveCount(0);
  });

  test("TC-SRCH-033 — 필터 초기화 버튼", async ({ page }) => {
    await page.getByTestId("search-input").fill("Coldplay");
    await page.getByTestId("search-button").click();

    await page.getByTestId("filter-button-country").click();
    await page.getByTestId("filter-option-country-Japan").click();
    await page.getByTestId("filter-reset-button").click();

    await expect(page.getByTestId("setlist-item-s1")).toBeVisible();
    await expect(page.getByTestId("setlist-item-s2")).toBeVisible();
  });

  test("TC-SRCH-024 — 재검색 시 결과 갱신", async ({ page }) => {
    await page.getByTestId("search-input").fill("Coldplay");
    await page.getByTestId("search-button").click();
    await expect(page.getByTestId("artist-name-a1")).toBeVisible();

    await page.getByTestId("search-input").fill("Beatles");
    await page.getByTestId("search-button").click();
    await expect(page.getByTestId("artist-name-a3")).toBeVisible();
  });
});
