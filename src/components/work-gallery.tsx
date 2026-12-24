"use client";

import { useRef, useState, type CSSProperties } from "react";
import { WorkCard } from "@/components/work-card";
import { chapters, type Card, type ChapterId } from "@/data/cards";

export type WorkFilter = ChapterId | "all";

export function WorkGallery({ items, initialFilter = "all" }: { items: Card[]; initialFilter?: WorkFilter }) {
  const [filter, setFilter] = useState<WorkFilter>(initialFilter);
  const top = useRef<HTMLDivElement>(null);
  const groups = chapters.map((chapter) => ({ ...chapter, items: items.filter((item) => item.chapter === chapter.id) })).filter((group) => group.items.length);
  const visible = groups.filter((group) => filter === "all" || group.id === filter);
  const shown = visible.reduce((sum, group) => sum + group.items.length, 0);

  function select(next: WorkFilter, button: HTMLElement) {
    setFilter(next);
    // The bar stays in view while scrolling, so a new choice starts again from its first picture.
    const start = top.current!.getBoundingClientRect().top + window.scrollY - 64;
    if (window.scrollY > start) window.scrollTo({ top: start, behavior: "instant" });
    button.parentElement!.scrollTo({ left: button.offsetLeft - 20, behavior: "smooth" });
    window.history.replaceState(null, "", next === "all" ? "/work" : `/work?filter=${next}`); // shareable link
  }

  return <>
    <div ref={top} />
    <div className="work-filters" role="group" aria-label="Choose a kind of work">
      {[{ id: "all" as const, label: "All", items }, ...groups].map((option) => <button type="button" key={option.id} onClick={(event) => select(option.id, event.currentTarget)} aria-pressed={filter === option.id}>{option.label} <span>{option.items.length}</span></button>)}
    </div>
    <p className="sr-only" aria-live="polite">{`${shown} ${shown === 1 ? "work" : "works"} shown`}</p>
    <div key={filter} className="chapters">
      {visible.map((group) => (
        <section key={group.id} className="chapter" aria-labelledby={`chapter-${group.id}`}>
          <header><h2 id={`chapter-${group.id}`}>{group.label}</h2><p>{group.intro}</p></header>
          <ul className="frames">
            {group.items.map((item) => <li key={item.slug} data-wide={item.ratio > 1} style={{ "--ratio": item.ratio } as CSSProperties}><WorkCard item={item} /></li>)}
          </ul>
        </section>
      ))}
    </div>
  </>;
}
