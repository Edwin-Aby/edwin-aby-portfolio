"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps, type MouseEvent } from "react";

let arrived: (() => void) | null = null;

/**
 * A link whose picture (marked data-morph) grows into the video on the next page.
 * Browsers without view transitions, and people who prefer less motion, get an ordinary link.
 */
export function MorphLink({ href, onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();
  function go(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    const picture = event.currentTarget.querySelector<HTMLElement>("[data-morph]");
    const plain = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (event.defaultPrevented || !plain || !picture || !document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    // Only one element may carry the name, so the current page's own video gives it up first.
    document.querySelectorAll<HTMLElement>(".project-media>*").forEach((element) => { element.style.viewTransitionName = "none"; });
    picture.style.viewTransitionName = "work";
    document.documentElement.dataset.morphing = "";
    const transition = document.startViewTransition(() => new Promise<void>((resolve) => {
      arrived = () => window.setTimeout(resolve, 0);
      window.setTimeout(resolve, 1500); // slow connection: stop holding the old page
      router.push(href);
    }));
    transition.ready.catch(() => {}); // skipped when the tab is hidden; the page still changes
    transition.finished.finally(() => { picture.style.viewTransitionName = ""; delete document.documentElement.dataset.morphing; });
  }
  return <Link href={href} onClick={go} {...rest} />;
}

/** Tells a waiting morph that the new page is on screen. */
export function MorphArrival() {
  const pathname = usePathname();
  useEffect(() => { arrived?.(); arrived = null; }, [pathname]);
  return null;
}
