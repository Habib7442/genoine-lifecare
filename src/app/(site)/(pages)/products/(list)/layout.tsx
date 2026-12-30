import { Suspense } from "react";

import { CatalogueFiltersSheet, CatalogueSidebar } from "@/components/product/catalogue-filters";
import { CatalogueHeading, CatalogueTitle } from "@/components/product/catalogue-heading";
import { FiltersSheet } from "@/components/product/filters-sheet";
import { ProductFiltersPanel } from "@/components/product/product-filters";
import { SearchBox, SearchBoxFromUrl } from "@/components/product/search-box";
import { getFacets } from "@/sanity/lib/catalogue";

/**
 * Heading, search and filters shared by every product list. They stay on screen while the
 * products below them load. The Suspense boundaries are for the parts that read the URL,
 * which isn't known in advance for combined filters (those pages aren't prebuilt).
 */
export default async function ProductListLayout({ children }: { children: React.ReactNode }) {
  const facets = await getFacets();
  const plainPanel = <ProductFiltersPanel facets={facets} filters={{}} />;

  return (
    <div className="mx-auto w-full max-w-7xl px-5 pt-8 pb-16 md:px-10 md:pt-12 md:pb-24">
      <header className="mb-6 md:mb-8">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">Our products</p>
        <Suspense fallback={<CatalogueTitle title="All products" />}>
          <CatalogueHeading facets={facets} />
        </Suspense>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Browse by speciality, category or dosage form, or search by name or composition.
        </p>
      </header>

      <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-10">
        <aside className="hidden lg:block">
          {/* Scrolls on its own: the filter list can be taller than the screen. Padding keeps focus rings unclipped. */}
          <div className="scrollbar-brand sticky top-24 -ml-1 max-h-[calc(100dvh-7rem)] overflow-y-auto py-1 pr-2 pl-1">
            <Suspense fallback={plainPanel}>
              <CatalogueSidebar facets={facets} />
            </Suspense>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex gap-3">
            <Suspense fallback={<SearchBox className="flex-1" />}>
              <SearchBoxFromUrl className="flex-1" />
            </Suspense>
            <div className="lg:hidden">
              <Suspense fallback={<FiltersSheet activeCount={0}>{plainPanel}</FiltersSheet>}>
                <CatalogueFiltersSheet facets={facets} />
              </Suspense>
            </div>
          </div>

          {/* scroll-mt: keeps results clear of the sticky header when Next.js scrolls to them. */}
          <div className="mt-4 [&>*]:scroll-mt-24">{children}</div>
        </div>
      </div>
    </div>
  );
}
