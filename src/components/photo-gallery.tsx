"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Photo } from "@/data/work";

/** The first photograph large, then the words (children), then the rest. Any of them opens the full-screen viewer. */
export function PhotoGallery({ photos, title, children }: { photos: Photo[]; title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();
  const [lead, ...rest] = photos;

  function show(index: number) {
    setOpen(true); setCurrent(index);
    dialog.current?.showModal(); // the browser keeps focus inside, closes on Escape and returns focus afterwards
    document.documentElement.style.overflow = "hidden";
    track.current?.scrollTo({ left: index * track.current.clientWidth, behavior: "instant" });
  }
  function move(step: number) {
    const next = Math.min(photos.length - 1, Math.max(0, current + step));
    track.current?.scrollTo({ left: next * track.current.clientWidth, behavior: reduce ? "instant" : "smooth" });
    setCurrent(next);
  }
  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1);
  }

  return <>
    <div className="project-media" style={{ "--ratio": lead.ratio } as CSSProperties}>
      <button type="button" className="project-still photo-open" onClick={() => show(0)} aria-label={`Open full screen: ${lead.alt}`}><Image src={lead.src} alt={lead.alt} fill priority sizes="(max-width: 899px) 92vw, 80vw" /></button>
    </div>
    {children}
    {rest.length > 0 && <ul className="photo-rows">
      {rest.map((photo, index) => <li key={photo.src} data-wide={photo.ratio > 1.2} style={{ "--ratio": photo.ratio } as CSSProperties}>
        <button type="button" className="photo-open" onClick={() => show(index + 1)} aria-label={`Open full screen: ${photo.alt}`}><Image src={photo.src} alt={photo.alt} fill sizes={photo.ratio > 1.2 ? "(max-width: 899px) 92vw, 60vw" : "(max-width: 899px) 46vw, 36vw"} /></button>
      </li>)}
    </ul>}
    <dialog ref={dialog} className="viewer" aria-label={`${title}, photographs`} onKeyDown={onKeyDown} onClose={() => { setOpen(false); document.documentElement.style.overflow = ""; }}>
      <ul ref={track} className="viewer-track" tabIndex={-1} onScroll={(event) => { if (open) setCurrent(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth)); }}>
        {photos.map((photo) => <li key={photo.src}>{open && <Image src={photo.src} alt={photo.alt} fill sizes="100vw" />}</li>)}
      </ul>
      <div className="viewer-bar">
        <p aria-live="polite">{photos[current].alt}{photos.length > 1 && <span>{current + 1} of {photos.length}</span>}</p>
        {photos.length > 1 && <>
          <button type="button" onClick={() => move(-1)} aria-label="Previous photograph"><ArrowLeft size={20} aria-hidden="true" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next photograph"><ArrowRight size={20} aria-hidden="true" /></button>
        </>}
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close"><X size={20} aria-hidden="true" /></button>
      </div>
    </dialog>
  </>;
}
