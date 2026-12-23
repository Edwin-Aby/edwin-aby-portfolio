import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { WorkGallery, type WorkFilter } from "@/components/work-gallery";
import { chapters, work } from "@/data/work";

export const metadata: Metadata = { title: "Work", description: "Photographs, reels and films by Edwin Aby: architecture and interiors, brands, street, macro, campus and Model UN." };
type Props = { searchParams: Promise<{ filter?: string }> };

export default async function WorkPage({ searchParams }: Props) {
  const params = await searchParams;
  const initialFilter: WorkFilter = chapters.find((chapter) => chapter.id === params.filter)?.id ?? "all";
  return (
    <article className="subpage work-page">
      <Reveal><h1 className="page-title">Every <em>frame.</em></h1><p className="page-deck">Photographs, reels and films in seven chapters, from quiet houses to loud campuses.</p></Reveal>
      <WorkGallery items={work} initialFilter={initialFilter} />
      <div className="work-invite"><Link className="arrow-link" href="/services">See the services <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </article>
  );
}
