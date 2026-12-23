import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ExperienceGroups } from "@/components/experience-groups";
import { education } from "@/data/experience";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <article className="subpage page-wrap experience-page">
      <Reveal><h1 className="page-title">Time spent<br /><em>making.</em></h1><p className="page-deck">A record of creative work, internships, campus involvement and MUN leadership, organised by the kind of work rather than one long list.</p></Reveal>
      <ExperienceGroups />
      <section className="experience-education-note">
        <div><h2>Learning the systems<br />behind <em>the image.</em></h2></div>
        <div><strong>{education.qualification}</strong><span>{education.institution}</span><span>{education.status}</span><Link className="text-link" href="/cv">Open my CV <ArrowUpRight size={15} /></Link></div>
      </section>
    </article>
  );
}
