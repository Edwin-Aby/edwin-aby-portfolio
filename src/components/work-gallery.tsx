"use client";

import { useState, type CSSProperties } from "react";
import { WorkCard } from "@/components/work-card";
import { chapters, type ChapterId, type WorkItem } from "@/data/work";

export type WorkFilter = ChapterId | "all";

export function WorkGallery({ items, initialFilter = "all" }: { items: WorkItem[]; initialFilter?: WorkFilter }) {
  const [filter, setFilter] = useState<WorkFilter>(initialFilter);
  const groups = chapters.map((chapter) => ({ ...chapter, items: items.filter((item) => item.chapter === chapter.id) })).filter((group) => group.items.length);
  const visible = groups.filter((group) => filter === "all" || group.id === filter);
  const shown = visible.reduce((sum, group) => sum + group.items.length, 0);

  function select(next: WorkFilter) {
    setFilter(next);
    window.history.replaceState(null, "", next === "all" ? "/work" : `/work?filter=${next}`); // shareable link
  }

  return <>
    <div className="work-filters" role="group" aria-label="Filter work by chapter">
      {[{ id: "all" as const, label: "Everything", items }, ...groups].map((option) => <button type="button" key={option.id} onClick={() => select(option.id)} aria-pressed={filter === option.id}>{option.label} <span>{option.items.length}</span></button>)}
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
