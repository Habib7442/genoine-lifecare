/**
 * Product list URLs. Filters are path segments, always in this order (AGENTS.md §7):
 *   /products/speciality/<slug>/category/<slug>/form/<slug>/page/<n>
 * Search is separate and covers all products: /products/search?q=<text>&page=<n>.
 */

export type ProductFilters = {
  /** Therapeutic area slug. */
  area?: string;
  /** Category slug. */
  category?: string;
  /** Dosage form as a slug, e.g. "ointment-cream" (see formSlug). */
  form?: string;
};

export const FILTER_KEYS = ["area", "category", "form"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];

export const PRODUCTS_PATH = "/products";
export const SEARCH_PATH = "/products/search";

/** Path segment for each filter ("speciality" is the word visitors see). */
const SEGMENTS: Record<FilterKey, string> = { area: "speciality", category: "category", form: "form" };
const PAGE_SEGMENT = "page";

/** Fills complete rows at both 2 and 3 columns. */
export const PAGE_SIZE = 24;
const MAX_PAGE = 1000;
const MAX_QUERY_LENGTH = 60;

type RawParam = string | string[] | undefined;

function first(value: RawParam): string | undefined {
  const trimmed = (Array.isArray(value) ? value[0] : value)?.trim();
  return trimmed ? trimmed : undefined;
}

/** Page number from text; anything that isn't a positive whole number is page 1. */
export function parsePage(value: RawParam): number {
  const text = first(value);
  if (!text || !/^\d{1,6}$/.test(text)) return 1;
  return Math.min(Math.max(Number(text), 1), MAX_PAGE);
}

export function parseSearchText(value: RawParam): string | undefined {
  return first(value)?.slice(0, MAX_QUERY_LENGTH);
}

/** "Ointment/Cream" → "ointment-cream" */
export function formSlug(form: string): string {
  return form
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Clean URL for the given filters (fixed order; empty values and page 1 dropped). */
export function productsHref(filters: ProductFilters = {}, page = 1): string {
  const parts = FILTER_KEYS.flatMap((key) => {
    const value = filters[key];
    return value ? [SEGMENTS[key], encodeURIComponent(value)] : [];
  });
  if (page > 1) parts.push(PAGE_SEGMENT, String(page));
  return [PRODUCTS_PATH, ...parts].join("/");
}

/** URL with one filter set (or removed when `value` is undefined); other filters are kept. */
export function withFilter(filters: ProductFilters, key: FilterKey, value: string | undefined): string {
  return productsHref({ ...filters, [key]: value });
}

export function searchHref(q: string | undefined, page = 1): string {
  if (!q) return PRODUCTS_PATH;
  const params = new URLSearchParams({ q });
  if (page > 1) params.set("page", String(page));
  return `${SEARCH_PATH}?${params}`;
}

export function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/** Read the segments after /products. Returns null when they aren't valid filter pairs. */
export function parseFilterPath(segments: string[]): { filters: ProductFilters; page: number } | null {
  if (segments.length % 2 !== 0) return null;
  const filters: ProductFilters = {};
  let page: number | undefined;

  for (let i = 0; i < segments.length; i += 2) {
    const name = segments[i];
    const value = decodeSegment(segments[i + 1]);
    if (name === PAGE_SEGMENT) {
      if (page !== undefined || !/^[1-9]\d{0,2}$/.test(value)) return null;
      page = Number(value);
      continue;
    }
    const key = FILTER_KEYS.find((k) => SEGMENTS[k] === name);
    if (!key || !value || filters[key]) return null;
    filters[key] = value;
  }
  return { filters, page: page ?? 1 };
}

/** Filters for the current pathname (client side); none on /products and the search page. */
export function filtersFromPathname(pathname: string): ProductFilters {
  const segments = pathname.split("/").filter(Boolean).slice(1);
  return parseFilterPath(segments)?.filters ?? {};
}

export function activeFilterCount(filters: ProductFilters): number {
  return FILTER_KEYS.filter((key) => filters[key]).length;
}

/** "Gastro" → "Gastro medicines"; names that already mean medicines ("Nutraceuticals") stay as they are. */
export function areaTitle(label: string): string {
  return /(ceuticals|infectives|biotics)$/i.test(label) ? label : `${label} medicines`;
}

/** Heading and title for a list, from the labels of its active filters. */
export function listTitle(labels: Partial<Record<FilterKey, string>>): string {
  const parts = [labels.area && areaTitle(labels.area), labels.category, labels.form].filter(Boolean);
  return parts.length ? parts.join(" – ") : "All products";
}

export type PageItem = number | "gap";

/** Page numbers to show: first, last, and the current page with its neighbours ("gap" = …). */
export function pageItems(page: number, pageCount: number): PageItem[] {
  const items: PageItem[] = [];
  let previous = 0;
  for (let n = 1; n <= pageCount; n++) {
    if (n !== 1 && n !== pageCount && Math.abs(n - page) > 1) continue;
    // A gap of a single page is shown as that page: "…" would take the same space.
    if (n - previous === 2) items.push(n - 1);
    else if (n - previous > 2) items.push("gap");
    items.push(n);
    previous = n;
  }
  return items;
}

/**
 * GROQ `match` pattern for the search box: each word becomes a prefix match,
 * so "panto 40" finds "Pantoprazole 40mg". Returns null when there's nothing to search.
 */
export function searchPattern(q: string | undefined): string[] | null {
  const words = (q ?? "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s.+-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 5);
  return words.length ? words.map((word) => `${word}*`) : null;
}
