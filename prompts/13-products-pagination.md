# 13 — Pagination on /products

## Goal

Split `/products` into numbered pages, so it stays quick and easy to browse as the range grows (77 products now, hundreds later).

## Read and inspected

- `AGENTS.md`, `node_modules/next/dist/docs/` (`use cache: remote`)
- `products/page.tsx`, `src/lib/product-filters.ts`, `src/sanity/lib/catalogue.ts`, `src/sanity/lib/fetch.ts`, `src/sanity/queries.ts`, `search-box.tsx`, `product-filters.tsx`, `active-filters.tsx`, `src/lib/seo.ts`
- Live page: 1.38 MB of HTML (50 KB compressed), because all 77 cards are sent at once

## Decisions

1. **24 products per page.** 24 fills complete rows at 2 and 3 columns. 77 products = 4 pages.
2. **Numbered pages, not infinite scroll or "Load more".** Links can be shared, the back button works, and the footer stays reachable.
3. **The page number lives in the URL:** `/products?category=capsules&page=2`. Page 1 has no `page` parameter.
4. **Changing a filter or the search goes back to page 1.** Existing filter links already leave out unknown parameters, so they need no change.
5. **Invalid page numbers** (`0`, `-1`, `abc`) show page 1. A number past the end shows the last page.
6. **Sanity returns only the 24 products needed**, plus the total count.
7. **SEO:** `/products?page=2` without filters gets its own canonical URL and "All products – Page 2" title. Filtered views keep `/products` as canonical, as now.
8. **No Redis.** Sanity results are already cached with `use cache` and refreshed by the webhook, Sanity's own CDN sits behind that, and the main page is served from Vercel's cache. If caching ever needs to be stronger, Next.js has `"use cache: remote"` built in, with no Redis code to maintain.

## Files to change

| File | Change |
|---|---|
| `src/lib/product-filters.ts` | `PAGE_SIZE`, `parsePage()`, optional page in `productsHref()`, `pageItems()` (which numbers to show) |
| `src/sanity/queries.ts` | `PRODUCT_LIST_QUERY` returns `{ total, items }`, sliced by `$start` and `$end` |
| `src/sanity/lib/catalogue.ts` | `getProducts(filters, page)` returns `{ products, total, page, pageCount }` |
| `src/components/product/pagination.tsx` | New Server Component made of links; no client JavaScript |
| `src/app/(site)/(pages)/products/page.tsx` | Use it; new results text; page metadata |
| `src/lib/seo.ts` | Metadata for page 2 onwards |
| `AGENTS.md` | Record the `page` parameter |

## UI

- **Position:** centred below the grid, 40px above. Hidden when there is only one page.
- **Desktop and tablet (768px+):** `‹ Previous  1  2  3  4  Next ›`. With many pages: `1 … 4 5 6 … 12`.
- **360px:** `‹  Page 2 of 4  ›`, with 44px touch targets.
- **Current page:** `bg-primary` with white text. Others: white with `border`, `hover:bg-secondary`. Previous/Next are faded and not clickable at the ends.
- **Results text:** "Showing 25–48 of 77 products". With a single page it stays "14 products".
- **On page change:** scroll to the top of the page.
- **Accessibility:** `<nav aria-label="Product pages">`, `aria-current="page"`, labels such as "Go to page 3", visible focus ring.

## Security requirements

- `page` is parsed to a whole number, and is passed to GROQ only as a parameter.

## Acceptance criteria

- Every product appears exactly once across the pages, in the same order as now.
- Filters and search are kept when moving between pages, and reset to page 1 when changed.
- A copied URL opens the same page and filters.
- The filter counts in the sidebar still show the full totals.

## Checks to run

- `pnpm typecheck`, `pnpm lint`, `pnpm build`
- Request pages 1–4 locally: 77 unique products, no repeats. Also `page=0`, `page=abc`, `page=999`, and a filter with a page.

## Manual test steps

1. Open `/products`: 24 products, "Showing 1–24 of 77 products", pages 1–4.
2. Click 2, then the browser's back button.
3. On page 2, choose "Capsules": it returns to page 1 with 28 products on 2 pages.
4. Choose "Dry syrups": 14 products, no page numbers.
5. Check at 360px, 768px and 1280px.
