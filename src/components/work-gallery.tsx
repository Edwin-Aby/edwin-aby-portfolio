"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { WorkCard } from "@/components/work-card";
import { matchesWorkFilter, workFilters, type WorkFilterId, type WorkItem } from "@/data/work";

export function WorkGallery({ items, initialFilter = "all" }: { items: WorkItem[]; initialFilter?: WorkFilterId }) {
  const [filter, setFilter] = useState<WorkFilterId>(initialFilter);
  const reduce = useReducedMotion();
  const count = (id: WorkFilterId) => items.filter((item) => matchesWorkFilter(item, id)).length;
  // Empty categories stay hidden until there is work in them, unless a link opened one directly.
  const options = workFilters.filter((option) => option.id === filter || count(option.id) > 0);
  const selected = workFilters.find((option) => option.id === filter) ?? workFilters[0];
  const visible = items.filter((item) => matchesWorkFilter(item, filter));
  const transition = { duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] as const };

  function selectFilter(next: WorkFilterId) {
    setFilter(next);
    window.history.replaceState(null, "", next === "all" ? "/work" : `/work?filter=${next}`); // shareable link
  }

  return <>
    <div className="work-filters" role="group" aria-label="Filter work by category">
      {options.map((option) => <button type="button" key={option.id} onClick={() => selectFilter(option.id)} aria-pressed={filter === option.id}>{option.label} <span>{count(option.id)}</span></button>)}
    </div>
    <p className="sr-only" aria-live="polite">{`${visible.length} ${visible.length === 1 ? "project" : "projects"} in ${selected.label}`}</p>
    {visible.length ? (
      <ul className="work-wall">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <motion.li key={item.slug} layout className={`work-wall-item work-wall-item--${item.aspectRatio ?? "landscape"}`} initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reduce ? 1 : 0.96, transition: { duration: reduce ? 0 : 0.18 } }} transition={transition}>
              <WorkCard item={item} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    ) : (
      <div className="work-empty"><h2>{selected.emptyTitle}</h2><p>{selected.emptyBody}</p><button type="button" className="arrow-link" onClick={() => selectFilter("all")}>Show all work</button></div>
    )}
  </>;
}
