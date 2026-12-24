import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/media/reveal";
import { ExperienceGroups } from "@/media/experience-groups";
import { render } from "@/media/shell";

export const dynamic = "force-static";


function ExperiencePage() {
  return (
    <article className="subpage page-wrap experience-page">
      <Reveal><h1 className="page-title">Time spent<br /><em>making.</em></h1><p className="page-deck">A record of creative work, internships, campus involvement and MUN leadership, organised by the kind of work rather than one long list.</p></Reveal>
      <ExperienceGroups />
      <a className="arrow-link experience-cv" href="/media/cv">Open my CV <ArrowUpRight size={18} aria-hidden="true" /></a>
    </article>
  );
}

export function GET() {
  return render({
    title: "Experience - Edwin Aby",
    path: "/media/experience",
    children: <ExperiencePage />,
  });
}
