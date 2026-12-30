import { ProductResults } from "@/components/product/product-results";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.products;

export default function ProductsPage() {
  return <ProductResults />;
}
