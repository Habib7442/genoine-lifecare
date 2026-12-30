import { X } from "lucide-react";
import Link from "next/link";

import { FILTER_KEYS, type FilterKey, type ProductFilters, PRODUCTS_PATH, withFilter } from "@/lib/product-filters";

import { LinkPending } from "./link-pending";
import type { ProductFacets } from "./types";

type ActiveFiltersProps = {
  filters: ProductFilters;
  q?: string;
  facets: ProductFacets;
};

/** Removable chips for the active filters (labels resolved from the facets). */
export function ActiveFilters({ filters, q, facets }: ActiveFiltersProps) {
  const label = (key: FilterKey, value: string): string => {
    const options = key === "area" ? facets.areas : key === "category" ? facets.categories : facets.forms;
    return options.find((o) => o.value === value)?.label ?? value;
  };

  const chips: { key: string; text: string; href: string }[] = FILTER_KEYS.flatMap((key) => {
    const value = filters[key];
    return value ? [{ key, text: label(key, value), href: withFilter(filters, key, undefined) }] : [];
  });
  if (q) chips.push({ key: "q", text: `“${q}”`, href: PRODUCTS_PATH });

  if (!chips.length) return null;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Active filters">
      {chips.map((chip) => (
        <li key={chip.key}>
          <Link
            href={chip.href}
            aria-label={`Remove filter ${chip.text}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-secondary py-1 pr-2 pl-3 text-sm text-primary transition-colors outline-none hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring"
          >
            {chip.text}
            <LinkPending>
              <X className="size-3.5" aria-hidden="true" />
            </LinkPending>
          </Link>
        </li>
      ))}
    </ul>
  );
}
