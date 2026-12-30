# 14 — Clean product filter URLs and loading states

## Goal

Replace `?area=…` style links with clean, indexable paths, and make filtering feel immediate.

## Read and inspected

- `AGENTS.md`; Next.js docs: `use-link-status`, `redirects`, `proxy`, dynamic routes
- `/products` page, `/products/[slug]`, `product-filters.ts`, `catalogue.ts`, `seo.ts`, `sitemap.ts`, `robots.ts`, filter, search and pagination components
- Live timing: a filter page takes 0.8–1.1 s to complete, with nothing on screen to show that the click worked. A prebuilt product page takes about 0.4 s on repeat.

## Why it is slow now

Filters are read from the query string, so the list is built on the server for every request and can't be prepared in advance. With paths, the common pages can be prebuilt and prefetched.

## New URLs

| Now | New |
|---|---|
| `/products?area=gastro` | `/products/speciality/gastro` |
| `/products?category=capsules` | `/products/category/capsules` |
| `/products?form=Sachet/Powder` | `/products/form/sachet-powder` |
| `/products?page=2` | `/products/page/2` |
| `/products?area=gastro&category=capsules&page=2` | `/products/speciality/gastro/category/capsules/page/2` |
| `/products?q=cef` | `/products/search?q=cef` |

Product pages stay at `/products/<name>`.

## Decisions

1. **Only search keeps a `?`.** Search text can be anything, and Google advises against indexing search result pages.
2. **Search covers all products.** It no longer combines with a filter: searching clears the filters, and choosing a filter clears the search. This is what lets every filter page be prebuilt.
3. **Fixed order in the path** (speciality, category, form, page), so each view has one address. Any other order, and `/page/1`, redirects to the right one. Unknown values show the not-found page.
4. **Old links keep working:** permanent redirect from the `?` versions.
5. **Indexing:**
   - Indexed, with their own title, description and canonical, and listed in the sitemap: `/products`, each speciality, each category (only those with products). Their later pages are indexed but not in the sitemap.
   - `noindex, follow`: dosage form pages (they repeat the categories), combined filters, and search. These are thin or duplicate lists that would weaken the main pages.
6. **Prebuilt pages:** every speciality, category and dosage form, with all their pages. Combined filters are built on first visit, then cached. The Sanity webhook refreshes them as now.
7. **Scroll fix included:** choosing a filter goes to the top of the page instead of landing on the footer.

## Loading states

- **Clicked filter:** a small spinner replaces its count straight away (`useLinkStatus`), without moving the layout. The same for filter tags and page numbers.
- **Product list:** skeleton cards in the same grid while products load. The heading, filters and search box stay in place.
- **Search:** the search icon becomes a spinner while results load.
- Spinners stop moving when the device asks for reduced motion. Screen readers hear "Loading products".

## Files to change

| File | Change |
|---|---|
| `src/lib/product-filters.ts` | Build and read paths instead of query strings |
| `src/app/(site)/(pages)/products/page.tsx` | All products, page 1 (static) |
| `src/app/(site)/(pages)/products/[...filters]/page.tsx` | New: filtered and paginated lists |
| `src/app/(site)/(pages)/products/search/page.tsx` | New: search results |
| `src/components/product/catalogue-view.tsx`, `catalogue-skeleton.tsx` | New: shared layout and loading state |
| `src/components/product/link-pending.tsx` | New: small client spinner |
| `product-filters.tsx`, `active-filters.tsx`, `pagination.tsx`, `search-box.tsx` | New links and spinners |
| `src/proxy.ts` | New: redirects old `?` links, for `/products` only |
| `src/lib/seo.ts`, `src/app/sitemap.ts` | Titles, canonicals, `noindex`, new sitemap entries |
| Footer, hero, speciality tiles, product breadcrumb | Link to the new paths |
| `AGENTS.md` | Update the URL and route rules |

## Security requirements

- Path and search values reach GROQ only as parameters.
- Redirects are built only from known filter names, and always stay on `/products`.

## Acceptance criteria

- No `?` in any product link except search.
- Every old link redirects to the matching new one.
- All 77 products are still reachable, with the same filter counts and order.
- Each speciality and category page has its own title and canonical, and is in the sitemap.
- Clicking a filter gives visible feedback immediately.

## Checks to run

- `pnpm typecheck`, `pnpm lint`, `pnpm build` (the new pages are listed as prerendered)
- Run the built site and request every speciality, category, form and page; combined filters; wrong values; and old links

## Manual test steps

1. Open `/products`, choose "Gastro": the address is `/products/speciality/gastro`, the page is at the top.
2. Add "Capsules", then remove each tag.
3. Go to page 2 of "Capsules" and use the back button.
4. Search "cef", then clear it.
5. Open an old link, `/products?area=gastro`: it goes to the new address.
6. In Chrome DevTools set the network to "Slow 4G" and choose filters to see the loading states.
7. Check 360px, 768px and 1280px, including the phone filter panel.
