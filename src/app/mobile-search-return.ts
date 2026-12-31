import { isMonth } from "./month-selection";

const returnPaths = new Set([
  "/",
  "/refunds",
  "/settings/account",
  "/settings/categories",
  "/settings/import",
  "/settings/members",
  "/settings/recurring",
]);

export function getMobileSearchReturnHref(href: string | null): string {
  if (!href) {
    return "/";
  }

  const queryStart = href.indexOf("?");
  const pathname = queryStart === -1 ? href : href.slice(0, queryStart);
  if (!returnPaths.has(pathname)) {
    return "/";
  }

  if (queryStart !== -1 && (pathname === "/" || pathname === "/refunds")) {
    const month = new URLSearchParams(href.slice(queryStart + 1)).get("month");
    if (isMonth(month ?? undefined)) {
      return `${pathname}?month=${month}`;
    }
  }

  return pathname;
}
