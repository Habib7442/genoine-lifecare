"use client";

import { LoaderCircle, Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

import { parseSearchText, SEARCH_PATH, searchHref } from "@/lib/product-filters";
import { cn } from "@/lib/utils";

type SearchBoxProps = {
  /** Search text currently in the URL. */
  q?: string;
  /** Already on the results page: update it in place instead of adding a history entry per word. */
  isSearchPage?: boolean;
  className?: string;
};

const DEBOUNCE_MS = 350;

/** The search box, filled from the URL. Needs a Suspense boundary (reads the query string). */
export function SearchBoxFromUrl({ className }: { className?: string }) {
  const isSearchPage = usePathname() === SEARCH_PATH;
  const params = useSearchParams();
  const q = isSearchPage ? parseSearchText(params.get("q") ?? undefined) : undefined;
  return <SearchBox q={q} isSearchPage={isSearchPage} className={className} />;
}

/** Searches all products by name + composition, after a short pause in typing. */
export function SearchBox({ q: urlQ, isSearchPage = false, className }: SearchBoxProps) {
  const router = useRouter();
  const [value, setValue] = useState(urlQ ?? "");
  const [isPending, startTransition] = useTransition();
  const timer = useRef<number | undefined>(undefined);

  // The query this box last sent to the URL. When results for it arrive, the user may
  // already have typed more, so that URL change must not overwrite the box.
  const [sentQ, setSentQ] = useState(urlQ);

  // Keep the box in sync only when the URL changes from elsewhere (chips, "Clear all", back button).
  const [lastQ, setLastQ] = useState(urlQ);
  if (urlQ !== lastQ) {
    setLastQ(urlQ);
    if (urlQ !== sentQ) {
      setSentQ(urlQ);
      setValue(urlQ ?? "");
    }
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function navigate(next: string) {
    const q = next.trim() || undefined;
    if (q === urlQ) return; // nothing changed (e.g. only a trailing space)
    setSentQ(q);
    startTransition(() => {
      if (isSearchPage) router.replace(searchHref(q), { scroll: false });
      else router.push(searchHref(q), { scroll: false });
    });
  }

  function onChange(next: string) {
    setValue(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => navigate(next), DEBOUNCE_MS);
  }

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        window.clearTimeout(timer.current);
        navigate(value);
      }}
      className={cn("relative", className)}
    >
      <label htmlFor="product-search" className="sr-only">
        Search products by name or composition
      </label>
      <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" aria-hidden="true">
        {isPending ? (
          <LoaderCircle className="size-4 animate-spin text-primary motion-reduce:animate-none" />
        ) : (
          <Search className="size-4 text-muted-foreground" />
        )}
      </span>
      <input
        id="product-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name or composition"
        autoComplete="off"
        maxLength={60}
        className="h-12 w-full rounded-full border bg-white pr-11 pl-11 text-[15px] outline-none placeholder:text-muted-foreground focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring/40 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-4" />
        </button>
      )}
    </form>
  );
}
