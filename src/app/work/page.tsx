import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { WorkGallery, type WorkFilter } from "@/components/work-gallery";
import { chapters } from "@/data/cards";
import { toCard, work } from "@/data/work";

export const metadata: Metadata = { title: "Work", description: "Selected photographs and films by Edwin Aby: homes and spaces, portraits, events, short films, cars and nature." };
type Props = { searchParams: Promise<{ filter?: string }> };

export default async function WorkPage({ searchParams }: Props) {
  const params = await searchParams;
  const initialFilter: WorkFilter = chapters.find((chapter) => chapter.id === params.filter)?.id ?? "all";
  return (
    <article className="subpage work-page">
      <Reveal><h1 className="page-title">Selected <em>work.</em></h1><p className="page-deck">A small selection of my strongest photographs and films. Tap one to see more.</p></Reveal>
      <WorkGallery items={work.map(toCard)} initialFilter={initialFilter} />
      <div className="work-invite"><Link className="arrow-link" href="/services">See the services <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </article>
  );
}
