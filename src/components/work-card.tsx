"use client";

import { useState } from "react";
import { MorphLink } from "@/components/morph-link";
import { PreviewMedia } from "@/components/preview-media";
import { lengthOf, mediaFor, type WorkItem } from "@/data/work";

export function WorkCard({ item }: { item: WorkItem }) {
  const [active, setActive] = useState(false);
  const { cover, preview } = mediaFor(item);
  const wide = item.ratio > 1;
  return (
    <MorphLink className="work-card" href={`/work/${item.slug}`} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(true); }} onPointerLeave={() => setActive(false)} onFocus={(event) => setActive(event.target.matches(":focus-visible"))} onBlur={() => setActive(false)}>
      <div className="work-card-media" data-morph style={{ aspectRatio: item.ratio }}>
        <PreviewMedia poster={cover} preview={preview} alt={item.alt} active={active} sizes={wide ? "(max-width: 899px) 92vw, 50vw" : "(max-width: 899px) 46vw, 24vw"} />
      </div>
      <div className="work-card-info"><h3>{item.title}</h3>{lengthOf(item) && <span>{lengthOf(item)}</span>}</div>
    </MorphLink>
  );
}
