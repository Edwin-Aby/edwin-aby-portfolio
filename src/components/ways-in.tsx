"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type WayIn = { name: string; detail: string; href: string; image: string };

export function WaysIn({ items }: { items: WayIn[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="ways">
      <nav className="ways-list" aria-label="Kinds of work">
        {items.map((item, index) => (
          <Link key={item.name} href={item.href} data-active={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
            <span className="ways-thumb"><Image src={item.image} alt="" fill sizes="96px" /></span>
            <span className="ways-name">{item.name}</span>
            <span className="ways-detail">{item.detail}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <div className="ways-print" aria-hidden="true">
        {items.map((item, index) => <Image key={item.name} src={item.image} alt="" fill sizes="36vw" data-active={index === active} />)}
      </div>
    </div>
  );
}
