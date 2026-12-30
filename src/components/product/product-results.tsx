import Link from "next/link";
import { redirect } from "next/navigation";

import { PAGE_SIZE, type ProductFilters, PRODUCTS_PATH, productsHref, searchHref } from "@/lib/product-filters";
import { getFacets, getProducts } from "@/sanity/lib/catalogue";

import { ActiveFilters } from "./active-filters";
import { Pagination } from "./pagination";
import { ProductGrid } from "./product-grid";

type ProductResultsProps = {
  filters?: ProductFilters;
  /** Search text; searching covers all products, so it is never combined with filters. */
  q?: string;
  page?: number;
};

/** Result count, active filters, product grid and page links for one list URL. */
export async function ProductResults({ filters = {}, q, page = 1 }: ProductResultsProps) {
  const [{ products, total, page: shownPage, pageCount }, facets] = await Promise.all([
    getProducts({ filters, q, page }),
    getFacets(),
  ]);
  const hrefFor = (n: number) => (q ? searchHref(q, n) : productsHref(filters, n));
  // A page past the end (e.g. an old link after products were removed) goes to the last page.
  if (shownPage !== page) redirect(hrefFor(shownPage));

  const firstShown = (page - 1) * PAGE_SIZE + 1;

  return (
    <>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {pageCount > 1
            ? `Showing ${firstShown}–${firstShown + products.length - 1} of ${total} products`
            : `${total} ${total === 1 ? "product" : "products"}`}
        </p>
        <ActiveFilters filters={filters} q={q} facets={facets} />
      </div>

      {products.length > 0 ? (
        <>
          <ProductGrid products={products} columns={3} className="mt-5" />
          <Pagination hrefFor={hrefFor} page={page} pageCount={pageCount} className="mt-10" />
        </>
      ) : (
        <EmptyState isSearch={Boolean(q)} />
      )}
    </>
  );
}

function EmptyState({ isSearch }: { isSearch: boolean }) {
  return (
    <div className="mt-5 flex flex-col items-center rounded-3xl bg-secondary px-6 py-16 text-center">
      <h2 className="font-heading text-xl font-semibold text-foreground">No products match</h2>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        {isSearch
          ? "Check the spelling, or try a shorter name or ingredient."
          : "Remove a filter to see more of our range."}
      </p>
      <Link
        href={PRODUCTS_PATH}
        className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors outline-none hover:bg-brand-primary-light focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Show all products
      </Link>
    </div>
  );
}
