"use client";

import Link from "next/link";
import { useState } from "react";
import { MediaSlot } from "@/components/media-slot";
import { PreviewMedia } from "@/components/preview-media";
import { previewFor, type WorkItem } from "@/data/work";

export function WorkCard({ item }: { item: WorkItem }) {
  const [active, setActive] = useState(false);
  const format = item.format ?? (item.kind === "Motion" ? "Video" : "Photography");
  const cover = item.poster ?? item.image;
  return (
    <Link className="work-card" href={`/work/${item.slug}`} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(true); }} onPointerLeave={() => setActive(false)} onFocus={(event) => setActive(event.target.matches(":focus-visible"))} onBlur={() => setActive(false)}>
      <div className={`media-slot work-card-media work-card-media--${item.aspectRatio ?? "landscape"}`}>
        {cover ? <PreviewMedia poster={cover} preview={previewFor(item)} alt={item.alt ?? ""} active={active} sizes="(max-width: 760px) 50vw, 60vw" /> : <MediaSlot label={item.category} />}
      </div>
      <div className="work-card-info"><h2>{item.title}</h2><span>{["Reels", "Videos", "Photography"].includes(item.category) ? format : `${item.category}, ${format.toLowerCase()}`}{item.year ? `, ${item.year}` : ""}</span></div>
    </Link>
  );
}
