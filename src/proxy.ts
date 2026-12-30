import { type NextRequest, NextResponse } from "next/server";

import { formSlug, parsePage, parseSearchText, productsHref, searchHref } from "@/lib/product-filters";

/** Permanent redirects from the old filter links (/products?area=gastro&page=2) to the clean paths. */
export function proxy(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const get = (key: string) => params.get(key)?.trim() || undefined;

  const q = parseSearchText(get("q"));
  const page = parsePage(get("page"));
  const form = get("form");
  const path = q
    ? searchHref(q, page)
    : productsHref({ area: get("area"), category: get("category"), form: form && formSlug(form) }, page);

  return NextResponse.redirect(new URL(path, request.url), 308);
}

/** Runs only for /products with one of the old parameters. */
export const config = {
  matcher: [
    { source: "/products", has: [{ type: "query", key: "area" }] },
    { source: "/products", has: [{ type: "query", key: "category" }] },
    { source: "/products", has: [{ type: "query", key: "form" }] },
    { source: "/products", has: [{ type: "query", key: "q" }] },
    { source: "/products", has: [{ type: "query", key: "page" }] },
  ],
};
