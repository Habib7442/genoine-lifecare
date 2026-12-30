import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { pageItems } from "@/lib/product-filters";
import { cn } from "@/lib/utils";

import { LinkPending } from "./link-pending";

type PaginationProps = {
  /** URL of page n, with the current filters or search. */
  hrefFor: (page: number) => string;
  page: number;
  pageCount: number;
  className?: string;
};

const ITEM = "inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-full border px-3 text-sm font-medium tabular-nums";
const LINK =
  "bg-background text-foreground transition-colors outline-none hover:bg-secondary hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** Page links below the product grid. */
export function Pagination({ hrefFor, page, pageCount, className }: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Product pages" className={cn("flex items-center justify-between gap-2 md:justify-center", className)}>
      <StepLink href={page > 1 ? hrefFor(page - 1) : undefined} label="Previous page">
        <LinkPending>
          <ChevronLeft className="size-4" aria-hidden="true" />
        </LinkPending>
        <span className="hidden md:inline">Previous</span>
      </StepLink>

      <p className="text-sm text-muted-foreground md:hidden">
        Page {page} of {pageCount}
      </p>

      <ul className="hidden items-center gap-2 md:flex">
        {pageItems(page, pageCount).map((item, index) => (
          <li key={item === "gap" ? `gap-${index}` : item}>
            {item === "gap" ? (
              <span className="px-1 text-muted-foreground" aria-hidden="true">
                …
              </span>
            ) : item === page ? (
              <span aria-current="page" className={cn(ITEM, "border-primary bg-primary text-primary-foreground")}>
                <span className="sr-only">Page </span>
                {item}
              </span>
            ) : (
              <Link href={hrefFor(item)} aria-label={`Go to page ${item}`} className={cn(ITEM, LINK)}>
                <LinkPending>{item}</LinkPending>
              </Link>
            )}
          </li>
        ))}
      </ul>

      <StepLink href={page < pageCount ? hrefFor(page + 1) : undefined} label="Next page">
        <span className="hidden md:inline">Next</span>
        <LinkPending>
          <ChevronRight className="size-4" aria-hidden="true" />
        </LinkPending>
      </StepLink>
    </nav>
  );
}

/** Previous/Next. Without an href (first or last page) it is faded and not clickable. */
function StepLink({ href, label, children }: { href?: string; label: string; children: ReactNode }) {
  if (!href) {
    return (
      <span aria-hidden="true" className={cn(ITEM, "text-muted-foreground opacity-50 md:px-4")}>
        {children}
      </span>
    );
  }
  return (
    <Link href={href} aria-label={label} className={cn(ITEM, LINK, "md:px-4")}>
      {children}
    </Link>
  );
}
