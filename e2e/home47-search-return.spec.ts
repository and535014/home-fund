import { expect, test } from "./fixtures";

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({
    "x-e2e-auth-user-id": "user-e2e-admin",
  });
});

test("closing mobile search restores the month selected on Home", async ({ page }) => {
  await page.goto("/?month=2026-06");

  await page.getByRole("button", { name: "2026-06", exact: true }).click();
  const picker = page.getByRole("dialog", { name: "自訂月份", exact: true });
  await picker.getByRole("combobox", { name: "月份", exact: true }).click();
  await page.getByRole("option", { name: "5 月", exact: true }).click();
  await picker.getByRole("button", { name: "套用月份", exact: true }).click();

  await expect(page).toHaveURL("/?month=2026-05");
  const homeUrl = page.url();
  const selectedMonth = new URL(homeUrl).searchParams.get("month");
  expect(selectedMonth).toBe("2026-05");

  const monthButton = page.getByRole("button", { name: "2026-05", exact: true });
  await expect(monthButton).toBeVisible();
  const monthLabel = await monthButton.innerText();

  const bottomNav = page.getByRole("navigation", { name: "主要導覽", exact: true });
  await bottomNav.getByRole("link", { name: "搜尋", exact: true }).tap();
  await expect(page).toHaveURL((url) => url.pathname === "/search");
  await page.getByRole("button", { name: "關閉搜尋頁", exact: true }).tap();

  await expect(page).toHaveURL(homeUrl);
  await expect(page.getByRole("button", { name: monthLabel, exact: true })).toBeVisible();
  await expect(bottomNav).toBeInViewport();
});

test("closing a fresh mobile search opens bare Home with admin controls", async ({ page }) => {
  await page.goto("/search");
  await page.getByRole("button", { name: "關閉搜尋頁", exact: true }).tap();

  await expect(page).toHaveURL("/");
  const bottomNav = page.getByRole("navigation", { name: "主要導覽", exact: true });
  await expect(bottomNav).toBeInViewport();
  await expect(bottomNav.getByRole("link", { name: "首頁", exact: true }))
    .toHaveAttribute("aria-current", "page");
  await bottomNav.getByRole("link", { name: "搜尋", exact: true }).tap({ trial: true });

  await page.getByRole("button", { name: "新增紀錄", exact: true }).tap();
  await expect(page.getByRole("dialog", { name: "新增紀錄", exact: true })).toBeVisible();
});
