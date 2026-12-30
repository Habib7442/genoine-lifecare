"use client";

import { LoaderCircle } from "lucide-react";
import { useLinkStatus } from "next/link";
import type { ReactNode } from "react";

/** Inside a <Link>: swaps its content for a small spinner from the click until the new page shows. */
export function LinkPending({ children }: { children: ReactNode }) {
  const { pending } = useLinkStatus();
  return pending ? (
    <LoaderCircle className="size-3.5 animate-spin text-primary motion-reduce:animate-none" aria-hidden="true" />
  ) : (
    children
  );
}
