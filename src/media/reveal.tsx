import type { ReactNode } from "react";

/** Fades its content in the first time it scrolls into view (media.js). */
export function Reveal({ children, className, delay, kind = "rise" }: { children: ReactNode; className?: string; delay?: number; kind?: "rise" | "image" | "quiet" }) {
  return <div className={className} data-reveal={kind} style={delay ? { transitionDelay: `${delay}s` } : undefined}>{children}</div>;
}
