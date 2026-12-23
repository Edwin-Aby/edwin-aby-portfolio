import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { WorkGallery } from "@/components/work-gallery";
import { work, workFilters } from "@/data/work";

export const metadata: Metadata = { title: "Work" };
type Props = { searchParams: Promise<{ filter?: string }> };

export default async function WorkPage({ searchParams }: Props) {
  const params = await searchParams;
  const initialFilter = workFilters.find((option) => option.id === params.filter)?.id ?? "all";
  return (
    <article className="subpage work-page">
      <Reveal><h1 className="page-title">The <em>archive.</em></h1><p className="page-deck">A growing collection of still photographs, reels, short videos and personal moving image.</p></Reveal>
      <WorkGallery items={work} initialFilter={initialFilter} />
      <div className="work-invite"><Link className="arrow-link" href="/services">See the services <ArrowUpRight size={15} /></Link></div>
    </article>
  );
}
