import { Skeleton } from "@/components/ui/skeleton";

/** Placeholder for ProductResults: same grid and card proportions, so nothing jumps when products arrive. */
export function ResultsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading products</span>
      <div aria-hidden="true">
        <Skeleton className="h-5 w-40" />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border">
              <Skeleton className="aspect-square w-full rounded-none" />
              <div className="flex flex-col gap-2 p-3 md:p-4">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="mt-2 h-10 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
