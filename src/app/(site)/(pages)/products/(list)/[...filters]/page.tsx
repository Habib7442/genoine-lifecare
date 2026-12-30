import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";

import { ProductResults } from "@/components/product/product-results";
import { ResultsSkeleton } from "@/components/product/results-skeleton";
import type { FacetOption } from "@/components/product/types";
import {
  activeFilterCount,
  decodeSegment,
  FILTER_KEYS,
  type FilterKey,
  PAGE_SIZE,
  parseFilterPath,
  type ProductFilters,
  productsHref,
} from "@/lib/product-filters";
import { productListMetadata } from "@/lib/seo";
import { getAreaBySlug, getFacets, getProducts } from "@/sanity/lib/catalogue";

type Props = PageProps<"/products/[...filters]">;

/** Cache Components needs at least one param; this one resolves to notFound(). */
const PLACEHOLDER = ["speciality", "__none__"];

/** "/products/a/b" → ["a", "b"] */
const toSegments = (href: string) => href.split("/").slice(2).map(decodeSegment);

/** Prebuild all products, each speciality, category and dosage form, with all their pages. */
export async function generateStaticParams(): Promise<{ filters: string[] }[]> {
  const facets = await getFacets();
  const pagesOf = (filters: ProductFilters, count: number) =>
    Array.from({ length: Math.ceil(count / PAGE_SIZE) }, (_, i) => productsHref(filters, i + 1));

  const hrefs = [
    // Every product has a dosage form (required), so this is the total. Page 1 is /products itself.
    ...pagesOf({}, facets.forms.reduce((sum, form) => sum + form.count, 0)).slice(1),
    ...facets.areas.flatMap((o) => pagesOf({ area: o.value }, o.count)),
    ...facets.categories.flatMap((o) => pagesOf({ category: o.value }, o.count)),
    ...facets.forms.flatMap((o) => pagesOf({ form: o.value }, o.count)),
  ];
  const params = hrefs.map((href) => ({ filters: toSegments(href) }));
  return params.length ? params : [{ filters: PLACEHOLDER }];
}

type ResolvedList = {
  filters: ProductFilters;
  page: number;
  labels: Partial<Record<FilterKey, string>>;
};

/** Filters, page and labels for the path; null when a segment or slug doesn't exist. */
async function resolveList(segments: string[]): Promise<ResolvedList | null> {
  const parsed = parseFilterPath(segments);
  if (!parsed) return null;

  const facets = await getFacets();
  const options: Record<FilterKey, FacetOption[]> = {
    area: facets.areas,
    category: facets.categories,
    form: facets.forms,
  };
  const labels: ResolvedList["labels"] = {};
  for (const key of FILTER_KEYS) {
    const value = parsed.filters[key];
    if (!value) continue;
    const match = options[key].find((option) => option.value === value);
    // No options at all means Sanity couldn't be read: show an empty list, not "not found".
    if (!match && options[key].length > 0) return null;
    labels[key] = match?.label ?? value;
  }
  return { ...parsed, labels };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const list = await resolveList((await params).filters);
  if (!list) return { title: "Page not found", robots: { index: false } };

  const { filters, page, labels } = list;
  const [area, products] = await Promise.all([
    filters.area && activeFilterCount(filters) === 1 ? getAreaBySlug(filters.area) : null,
    getProducts({ filters, page }),
  ]);
  const isEmpty = products.total === 0 || products.page !== page;
  return productListMetadata({ filters, page, labels, isEmpty, description: area?.description });
}

/** `params` is awaited inside <Suspense> so the route has an instant shell (see products/[slug]). */
export default function FilteredProductsPage({ params }: Props) {
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <FilteredResults params={params} />
    </Suspense>
  );
}

async function FilteredResults({ params }: Pick<Props, "params">) {
  const segments = (await params).filters;
  const list = await resolveList(segments);
  if (!list) notFound();

  // One address per list: other segment orders and /page/1 go to the canonical path.
  const href = productsHref(list.filters, list.page);
  if (toSegments(href).join("/") !== segments.map(decodeSegment).join("/")) permanentRedirect(href);
  return <ProductResults filters={list.filters} page={list.page} />;
}
