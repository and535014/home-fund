import { describe, expect, it } from "vitest";
import { getMobileSearchReturnHref } from "./mobile-search-return";

describe("mobile search return", () => {
  it.each([
    ["/?month=2026-05", "/?month=2026-05"],
    ["/refunds?month=2025-12", "/refunds?month=2025-12"],
    ["/settings/account", "/settings/account"],
    ["/settings/categories", "/settings/categories"],
    ["/settings/import", "/settings/import"],
    ["/settings/members", "/settings/members"],
    ["/settings/recurring", "/settings/recurring"],
  ])("restores the current page %s", (href, expected) => {
    expect(getMobileSearchReturnHref(href)).toBe(expected);
  });

  it("decodes the month and keeps only the allowed parameter", () => {
    expect(getMobileSearchReturnHref("/?month=2026%2D05&next=%2Fauth%2Flogout"))
      .toBe("/?month=2026-05");
    expect(getMobileSearchReturnHref("/settings/account?month=2026-05"))
      .toBe("/settings/account");
  });

  it.each([
    null,
    "https://example.com/?month=2026-05",
    "//example.com/?month=2026-05",
    "/\\example.com",
    "/%2Fexample.com",
    "/search",
    "/settings/account/extra",
    "/auth/logout",
    "/?month=2026-00",
    "/?month=2026-13",
    "/?month=2026-5",
    "/?month=2026-05%26next%3D%2Fauth%2Flogout",
  ])("falls back to bare Home for %s", (href) => {
    expect(getMobileSearchReturnHref(href)).toBe("/");
  });
});
