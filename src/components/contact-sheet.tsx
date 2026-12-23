"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { chapterOf, lengthOf, mediaFor, type WorkItem } from "@/data/work";

type Cell = { x: number; y: number; w: number; h: number };
type Sheet = { width: number; height: number; cells: Cell[]; radius: number; zoom: number };

const GAP = 6;
const PULLED = 0.74; // share of the scroll that pulls the camera back; the rest holds still on the sheet
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Rows of equal-height frames that fill the area, like strips of negatives laid on a sheet. */
function layOut(ratios: number[], width: number, height: number): Cell[] {
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
  let best: Cell[] = [], bestArea = 0;
  for (let rowCount = 1; rowCount <= 14; rowCount++) {
    const rows: number[][] = Array.from({ length: rowCount }, () => []);
    let run = 0;
    ratios.forEach((ratio, index) => { rows[Math.min(rowCount - 1, Math.floor(((run + ratio / 2) / total) * rowCount))].push(index); run += ratio; });
    if (rows.some((row) => !row.length)) continue;
    const heights = rows.map((row) => (width - GAP * (row.length - 1)) / row.reduce((sum, index) => sum + ratios[index], 0));
    const tall = heights.reduce((sum, value) => sum + value, 0) + GAP * (rowCount - 1);
    const fit = Math.min(1, height / tall);
    if (fit * fit * tall <= bestArea) continue;
    bestArea = fit * fit * tall;
    const cells: Cell[] = [];
    let y = (height - tall * fit) / 2;
    rows.forEach((row, r) => {
      let x = (width * (1 - fit)) / 2;
      row.forEach((index) => { const w = heights[r] * ratios[index] * fit; cells[index] = { x, y, w, h: heights[r] * fit }; x += w + GAP * fit; });
      y += (heights[r] + GAP) * fit;
    });
    best = cells;
  }
  return best;
}

/**
 * Home opens inside one photograph. Scrolling pulls the camera back until that photograph is a single
 * frame on a contact sheet of all the work, under red safelight. A loupe shows any frame in full colour.
 */
export function ContactSheet({ items, start, children }: { items: WorkItem[]; start: string; children: ReactNode }) {
  const startIndex = items.findIndex((item) => item.slug === start);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const print = useRef<HTMLDivElement>(null);
  const lastTouch = useRef(false);
  const reduce = useReducedMotion() ?? false;
  const inView = useInView(stage, { amount: 0.6 });
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [settled, setSettled] = useState(false);
  const [active, setActive] = useState(startIndex);
  const [touring, setTouring] = useState(true);
  const [held, setHeld] = useState(false); // someone is steering the loupe

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.6, restDelta: 0.0005 });
  const pull = useTransform(reduce ? scrollYProgress : smooth, [0, PULLED], [0, 1], { clamp: true });

  // Camera: the sheet and the opening photograph share one scale, so the photograph lands exactly in its frame.
  const camera = useRef({ scale: 1, fromX: 0, fromY: 0, toX: 0, toY: 0 });
  const sheetScale = useMotionValue(1), sheetX = useMotionValue(0), sheetY = useMotionValue(0);
  const printScale = useMotionValue(1), printX = useMotionValue(0), printY = useMotionValue(0);
  const sheetOpacity = useTransform(pull, reduce ? [0.4, 1] : [0.08, 0.5], [0, 1]);
  const printOpacity = useTransform(pull, [0.4, 1], [1, reduce ? 0 : 1]);
  const shade = useTransform(pull, [0, 0.45], [1, 0]);
  const safelight = useTransform(pull, [0.45, 0.95], [0, 1]);
  const copyOpacity = useTransform(pull, [0, 0.26], [1, 0]);
  const copyY = useTransform(pull, [0, 0.3], [0, reduce ? 0 : -70]);
  const copyVisibility = useTransform(pull, (value) => (value > 0.27 ? "hidden" : "visible"));

  const aim = useCallback((progress: number) => {
    const { scale, fromX, fromY, toX, toY } = camera.current;
    const eased = reduce ? 1 : progress * progress * (3 - 2 * progress);
    const zoom = Math.pow(scale, 1 - eased);
    // Move at the pace of the zoom, so the frame travels in a straight, even line.
    const share = scale === 1 ? 1 : (scale - zoom) / (scale - 1);
    const x = fromX + (toX - fromX) * share, y = fromY + (toY - fromY) * share;
    sheetScale.set(zoom); sheetX.set(x - toX * zoom); sheetY.set(y - toY * zoom);
    if (reduce) return;
    printScale.set(zoom / scale); printX.set(x - fromX); printY.set(y - fromY);
  }, [reduce, sheetScale, sheetX, sheetY, printScale, printX, printY]);

  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      if (!stage.current || !area.current || !print.current) return;
      const box = area.current, width = box.clientWidth, height = box.clientHeight;
      const cells = layOut(items.map((item) => item.ratio), width, height);
      const cell = cells[startIndex], photo = print.current;
      camera.current = {
        scale: photo.offsetWidth / cell.w,
        fromX: photo.offsetLeft + photo.offsetWidth / 2, fromY: photo.offsetTop + photo.offsetHeight / 2,
        toX: box.offsetLeft + cell.x + cell.w / 2, toY: box.offsetTop + cell.y + cell.h / 2,
      };
      const phone = width < 700;
      setSheet({ width, height, cells, radius: Math.round(phone ? Math.min(width * 0.27, 120) : Math.min(height * 0.29, 215)), zoom: phone ? 2.3 : 1.95 });
      aim(pull.get());
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, [items, startIndex, aim, pull]);

  useMotionValueEvent(pull, "change", (value) => { aim(value); setSettled(value > 0.985); });

  // Loupe
  const goalX = useMotionValue(0), goalY = useMotionValue(0);
  const spring = { stiffness: 210, damping: 30, mass: 0.7 };
  const springX = useSpring(goalX, spring), springY = useSpring(goalY, spring);
  const eyeX = reduce ? goalX : springX, eyeY = reduce ? goalY : springY;
  const open = useSpring(0, { stiffness: 190, damping: 24 });
  const radius = sheet?.radius ?? 0, zoom = sheet?.zoom ?? 1;
  // On phones the lens stops at the edge of the sheet, but still shows the chosen frame.
  const keepIn = (value: number, size: number) => (sheet && sheet.width < 700 ? Math.min(size - radius, Math.max(radius, value)) : value) - radius;
  const loupeX = useTransform(eyeX, (value) => keepIn(value, sheet?.width ?? 0)), loupeY = useTransform(eyeY, (value) => Math.min(keepIn(value, sheet?.height ?? 0), (sheet?.height ?? 0) - radius * 2 + 12)); // stays clear of the title below
  const insideX = useTransform(eyeX, (value) => radius - value * zoom), insideY = useTransform(eyeY, (value) => radius - value * zoom);

  const lookAt = useCallback((index: number) => {
    const cell = sheet?.cells[index];
    if (!cell) return;
    setActive(index); goalX.set(cell.x + cell.w / 2); goalY.set(cell.y + cell.h / 2);
  }, [sheet, goalX, goalY]);

  useEffect(() => { if (sheet && !settled) { lookAt(startIndex); setHeld(false); } }, [sheet, settled, lookAt, startIndex]);
  useEffect(() => { if (reduce) open.jump(settled ? 1 : 0); else animate(open, settled ? 1 : 0, { type: "spring", stiffness: 190, damping: 24 }); }, [settled, reduce, open]);

  // Left alone, the loupe wanders from frame to frame.
  const tour = settled && inView && touring && !held && !reduce;
  useEffect(() => {
    if (!tour) return;
    const timer = window.setInterval(() => lookAt((active + 13) % items.length), 2800);
    return () => window.clearInterval(timer);
  }, [tour, active, items.length, lookAt]);

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !settled || !sheet || !area.current) return;
    const box = area.current.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
    setHeld(true); goalX.set(x); goalY.set(y);
    const found = sheet.cells.findIndex((cell) => x >= cell.x && x <= cell.x + cell.w + GAP && y >= cell.y && y <= cell.y + cell.h + GAP);
    if (found >= 0) setActive(found);
  }
  // On touch screens the first tap brings the loupe over, the second opens the work.
  function onClick(event: MouseEvent, index: number) {
    if (!lastTouch.current || index === active) return;
    event.preventDefault(); setHeld(true); lookAt(index);
  }
  function onFocus(event: FocusEvent<HTMLAnchorElement>, index: number) {
    if (!event.target.matches(":focus-visible") || lastTouch.current) return;
    if (section.current && !settled) window.scrollTo({ top: section.current.offsetTop + section.current.offsetHeight - window.innerHeight, behavior: "instant" });
    setHeld(true); lookAt(index);
  }

  const current = items[active] ?? items[0];
  const place = (cell: Cell | undefined) => cell && { left: cell.x, top: cell.y, width: cell.w, height: cell.h };

  return (
    <section ref={section} className="sheet" aria-labelledby="home-title">
      <span id="work" className="sheet-anchor" />
      <div ref={stage} className="sheet-stage">
        <motion.div className="sheet-camera" style={{ scale: sheetScale, x: sheetX, y: sheetY, opacity: sheetOpacity }}>
          <div ref={area} className="sheet-area" onPointerMove={onPointerMove} onPointerLeave={() => setHeld(false)} onPointerDown={(event) => { lastTouch.current = event.pointerType !== "mouse"; }}>
            <ul data-ready={Boolean(sheet)}>
              {items.map((item, index) => (
                <li key={item.slug} style={place(sheet?.cells[index])}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- small ready-made thumbnails, shown twice */}
                  <Link href={`/work/${item.slug}`} prefetch={false} draggable={false} aria-label={`${item.title}, ${chapterOf(item).label}`} onClick={(event) => onClick(event, index)} onFocus={(event) => onFocus(event, index)}><img src={mediaFor(item).thumb} alt="" draggable={false} decoding="async" /></Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div ref={print} className="sheet-print" style={{ scale: printScale, x: printX, y: printY, opacity: printOpacity }}>
          <Image src="/images/hero/raft.jpg" alt="A person paddling a bamboo raft across bright water, framed by dark leaves" fill priority sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" />
          <motion.span className="sheet-print-red" style={{ opacity: safelight }} aria-hidden="true" />
        </motion.div>
        <motion.span className="sheet-shade" style={{ opacity: shade }} aria-hidden="true" />
        <span className="hero-safelight" aria-hidden="true" />
        <span className="hero-dark" aria-hidden="true" />

        <motion.div className="hero-copy" style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }}>{children}</motion.div>

        {sheet && (
          <div className="loupe-plane" aria-hidden="true">
            <motion.div className="loupe" style={{ x: loupeX, y: loupeY, scale: open, opacity: open, width: radius * 2, height: radius * 2 }}>
              <motion.div className="loupe-sheet" style={{ x: insideX, y: insideY, width: sheet.width * zoom, height: sheet.height * zoom }}>
                {items.map((item, index) => {
                  const cell = sheet.cells[index], preview = mediaFor(item).preview;
                  return (
                    <span key={item.slug} style={{ left: cell.x * zoom, top: cell.y * zoom, width: cell.w * zoom, height: cell.h * zoom }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={mediaFor(item).thumb} alt="" decoding="async" />
                      {index === active && settled && inView && preview && !reduce && <LoupeClip src={preview} />}
                    </span>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        )}

        <div className="sheet-caption" data-visible={settled}>
          <Link href={`/work/${current.slug}`} tabIndex={settled ? 0 : -1}>
            <strong key={current.slug}>{current.title}</strong>
            <span>{chapterOf(current).label}{lengthOf(current) ? `, ${lengthOf(current)}` : ""}</span>
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
          <button type="button" onClick={() => { setTouring(!touring); setHeld(false); }} tabIndex={settled ? 0 : -1} aria-label={touring ? "Stop the loupe moving by itself" : "Let the loupe move by itself"}>{touring ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}</button>
        </div>
      </div>
    </section>
  );
}

/** Waits for the loupe to rest before downloading, so sweeping across the sheet stays light. */
function LoupeClip({ src }: { src: string }) {
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const timer = window.setTimeout(() => setReady(true), 220);
    return () => window.clearTimeout(timer);
  }, []);
  return ready ? <video src={src} autoPlay muted loop playsInline tabIndex={-1} data-visible={playing} onPlaying={() => setPlaying(true)} /> : null;
}
