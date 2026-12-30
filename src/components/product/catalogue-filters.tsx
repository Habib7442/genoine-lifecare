"use client";

import { usePathname } from "next/navigation";

import { activeFilterCount, filtersFromPathname, SEARCH_PATH } from "@/lib/product-filters";

import { FiltersSheet } from "./filters-sheet";
import { ProductFiltersPanel } from "./product-filters";
import type { ProductFacets } from "./types";

/** Filter list for the desktop sidebar; the active filters come from the URL. */
export function CatalogueSidebar({ facets }: { facets: ProductFacets }) {
  const pathname = usePathname();
  return (
    <ProductFiltersPanel
      facets={facets}
      filters={filtersFromPathname(pathname)}
      isSearch={pathname === SEARCH_PATH}
    />
  );
}

/** The same filters in a sheet, for phones and tablets. */
export function CatalogueFiltersSheet({ facets }: { facets: ProductFacets }) {
  const pathname = usePathname();
  return (
    <FiltersSheet activeCount={activeFilterCount(filtersFromPathname(pathname))}>
      <CatalogueSidebar facets={facets} />
    </FiltersSheet>
  );
}
