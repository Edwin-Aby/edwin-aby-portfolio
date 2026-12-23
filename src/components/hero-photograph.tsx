"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** The home photograph comes up like a print in the developer: black, then red safelight, then the full image (CSS). */
export function HeroPhotograph() {
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);

  return (
    <div ref={frame} className="hero-print">
      <motion.div className="hero-print-image" style={{ y }}>
        <Image src="/images/hero/raft.jpg" alt="A person paddling a bamboo raft across bright water, framed by dark leaves" fill priority sizes="100vw" />
      </motion.div>
      <span className="hero-safelight" aria-hidden="true" />
      <span className="hero-dark" aria-hidden="true" />
    </div>
  );
}
