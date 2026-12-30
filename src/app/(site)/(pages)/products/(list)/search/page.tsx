import { redirect } from "next/navigation";
import { Suspense } from "react";

import { ProductResults } from "@/components/product/product-results";
import { ResultsSkeleton } from "@/components/product/results-skeleton";
import { parsePage, parseSearchText, PRODUCTS_PATH } from "@/lib/product-filters";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.productSearch;

export default function ProductSearchPage({ searchParams }: PageProps<"/products/search">) {
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchResults({ searchParams }: Pick<PageProps<"/products/search">, "searchParams">) {
  const params = await searchParams;
  const q = parseSearchText(params.q);
  if (!q) redirect(PRODUCTS_PATH);
  return <ProductResults q={q} page={parsePage(params.page)} />;
}
