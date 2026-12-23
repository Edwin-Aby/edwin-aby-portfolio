"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MorphArrival } from "@/components/morph-link";

/** A quick CSS fade on each new page. Nothing waits for the old page to leave, so links respond at once. */
export function PageTransition({ children }: { children: ReactNode }) {
  return <><div key={usePathname()} className="page-transition">{children}</div><MorphArrival /></>;
}
