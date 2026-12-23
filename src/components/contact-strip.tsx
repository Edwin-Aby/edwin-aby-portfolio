"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { MorphLink } from "@/components/morph-link";
import { PreviewMedia } from "@/components/preview-media";
import { chapterOf, mediaFor, type WorkItem } from "@/data/work";

/**
 * The work as one strip of film. With a mouse, scrolling the page pulls the strip through;
 * on touch screens and with reduced motion it is an ordinary swipeable row.
 */
export function ContactStrip({ items }: { items: WorkItem[] }) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(section, { amount: 0.15 });
  const [travel, setTravel] = useState(0); // 0 = swipeable row
  const [selected, setSelected] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 900px) and (min-height: 560px) and (hover: hover) and (pointer: fine)");
    const measure = () => {
      if (!viewport.current || !track.current) return;
      const distance = track.current.scrollWidth - viewport.current.clientWidth;
      setTravel(desktop.matches && !reduce && distance > 0 ? distance : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (viewport.current) observer.observe(viewport.current);
    if (track.current) observer.observe(track.current);
    desktop.addEventListener("change", measure);
    return () => { observer.disconnect(); desktop.removeEventListener("change", measure); };
  }, [reduce]);

  // The frame under a point that slides from the left edge to the right edge, so the first and last can both be picked.
  const pick = useCallback((offset: number, distance: number) => {
    if (!viewport.current || !track.current) return;
    const progress = distance > 0 ? Math.min(1, Math.max(0, offset / distance)) : 0;
    const point = offset + viewport.current.clientWidth * (0.18 + progress * 0.64);
    let nearest = 0, best = Infinity;
    Array.from(track.current.children).forEach((child, index) => {
      const frame = child as HTMLElement;
      const gap = Math.abs(frame.offsetLeft + frame.offsetWidth / 2 - point);
      if (gap < best) { best = gap; nearest = index; }
    });
    setSelected(nearest);
  }, []);

  useMotionValueEvent(x, "change", (value) => { if (travel) pick(-value, travel); });

  // Tabbing to a frame that is off to the side scrolls the page until the strip shows it.
  function onFocus(event: FocusEvent<HTMLLIElement>, index: number) {
    setSelected(index);
    if (!travel || !section.current || !viewport.current || !event.target.matches(":focus-visible")) return;
    const frame = event.currentTarget;
    const offset = Math.min(travel, Math.max(0, frame.offsetLeft + frame.offsetWidth / 2 - viewport.current.clientWidth / 2));
    window.scrollTo({ top: section.current.getBoundingClientRect().top + window.scrollY + offset, behavior: "instant" });
  }

  return (
    <section ref={section} className={`strip${travel ? " strip--pinned" : ""}`} style={travel ? { height: `calc(100svh + ${travel}px)` } : undefined} aria-labelledby="strip-title">
      <div className="strip-stage">
        <header className="strip-head">
          <h2 id="strip-title">Start <i>with these.</i></h2>
          <Link className="arrow-link" href="/work">See all work <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </header>
        <div ref={viewport} className="strip-viewport" onScroll={(event) => { if (!travel) pick(event.currentTarget.scrollLeft, event.currentTarget.scrollWidth - event.currentTarget.clientWidth); }}>
          <motion.ul ref={track} className="strip-track" style={{ x }}>
            {items.map((item, index) => {
              const on = index === selected;
              return (
                <li key={item.slug} className="strip-frame" style={{ "--ratio": item.ratio } as CSSProperties} data-selected={on} onPointerEnter={(event) => { if (event.pointerType === "mouse") setSelected(index); }} onFocus={(event) => onFocus(event, index)}>
                  <MorphLink href={`/work/${item.slug}`} draggable={false}>
                    <span className="strip-print">
                      <span className="strip-image" data-morph><PreviewMedia poster={mediaFor(item).cover} preview={mediaFor(item).preview} alt={item.alt} active={on && inView} sizes="(max-width: 899px) 70vw, 40vw" /></span>
                      <svg className="pencil-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M60 2.5C28 .5 4 3 2.4 22c-1.3 20-1.2 45 .5 63 1 11 14 12.5 44 12.8 34 .4 49.5-1.5 50.7-14 1.6-20 1.4-46 .2-66C96.9 4.5 78 1.5 38 4.2" />
                      </svg>
                    </span>
                    <span className="strip-caption"><strong>{item.title}</strong><span>{chapterOf(item).label}</span></span>
                  </MorphLink>
                </li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
