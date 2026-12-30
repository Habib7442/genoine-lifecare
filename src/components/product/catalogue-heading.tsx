"use client";

import { usePathname } from "next/navigation";

import { type FilterKey, filtersFromPathname, listTitle, SEARCH_PATH } from "@/lib/product-filters";

import type { FacetOption, ProductFacets } from "./types";

/** Page heading for the current list. Lives in the layout, so it stays put while products load. */
export function CatalogueHeading({ facets }: { facets: ProductFacets }) {
  const pathname = usePathname();
  if (pathname === SEARCH_PATH) return <CatalogueTitle title="Search results" />;

  const filters = filtersFromPathname(pathname);
  const options: Record<FilterKey, FacetOption[]> = {
    area: facets.areas,
    category: facets.categories,
    form: facets.forms,
  };
  const label = (key: FilterKey) => options[key].find((option) => option.value === filters[key])?.label;
  return <CatalogueTitle title={listTitle({ area: label("area"), category: label("category"), form: label("form") })} />;
}

export function CatalogueTitle({ title }: { title: string }) {
  return (
    <h1 className="mt-2 font-heading text-[28px] leading-tight font-semibold text-foreground md:text-[40px]">{title}</h1>
  );
}
