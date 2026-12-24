"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/** Poster image with a short silent clip that fades in while `active`. The clip is only downloaded when first needed. */
export function PreviewMedia({ poster, preview, alt, active, sizes }: { poster: string; preview?: string; alt: string; active: boolean; sizes: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!active || reduce || !preview) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData || !window.matchMedia("(hover: hover)").matches) return; // phones keep the still picture
    // Wait for the pointer or scroll to settle so passing over a frame does not start a download.
    const timer = window.setTimeout(() => setWanted(true), 140);
    return () => window.clearTimeout(timer);
  }, [active, reduce, preview]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    // play() rejects when the browser refuses autoplay or pause() interrupts it; the poster simply stays.
    if (active && !reduce) element.play().catch(() => {});
    else element.pause();
  }, [active, reduce, wanted]);

  return <>
    <Image src={poster} alt={alt} fill sizes={sizes} className="media-image" />
    {wanted && <video ref={video} className="preview-clip" src={preview} data-visible={active && playing} muted loop playsInline preload="auto" tabIndex={-1} aria-hidden="true" onPlaying={() => setPlaying(true)} />}
  </>;
}
