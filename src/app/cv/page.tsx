import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { CvPrintButton } from "@/components/cv-print-button";
import { chronologicalExperience, education, languages, skills } from "@/data/experience";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "CV", description: "Edwin Aby’s CV: photography, video, media leadership and technical study." };

const skillGroups = [
  { label: "Creative", items: skills.creative },
  { label: "Technical", items: skills.technical },
  { label: "Software", items: skills.tools },
  { label: "Working with people", items: skills.professional },
];

const readable = (href: string) => href.replace(/^https:\/\/(www\.)?/, "");

export default function CvPage() {
  const hasDownload = existsSync(path.join(process.cwd(), "public", site.cvPath));
  return (
    <article className="cv-page page-wrap">
      <header className="cv-intro">
        <h1 className="page-title">Curriculum <em>vitae.</em></h1>
        <div className="cv-actions">
          {hasDownload && <a className="solid-link" href={site.cvPath} download>Download PDF <ArrowDownToLine size={18} aria-hidden="true" /></a>}
          <CvPrintButton />
        </div>
      </header>

      <div className="cv">
        <header className="cv-top">
          <h2>Edwin Aby</h2>
          <p>Photographer, videographer and video editor. {chronologicalExperience.find((item) => item.id === "tedxrset")!.role} at TEDxRSET.</p>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.url}>{readable(site.url)}</a></li>
            {site.socials.map((social) => <li key={social.label}><a href={social.href}>{readable(social.href)}</a></li>)}
          </ul>
        </header>

        <section>
          <h3>Education</h3>
          <div className="cv-role"><h4>{education.qualification.replace(" - ", ", ")}</h4><p>{education.institution}</p></div>
        </section>

        <section>
          <h3>Experience</h3>
          <ol>
            {chronologicalExperience.map((item) => (
              <li className="cv-role" key={item.id}>
                <h4>{item.role}</h4>
                {item.dateDisplay && <span className="cv-date">{item.dateDisplay}</span>}
                <p>{item.organization}{item.engagement ? `, ${item.engagement.toLowerCase()}` : ""}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h3>Skills</h3>
          <dl>{skillGroups.map((group) => <div key={group.label}><dt>{group.label}</dt><dd>{group.items.join(", ")}</dd></div>)}</dl>
        </section>

        <section>
          <h3>Languages</h3>
          <dl>{languages.map((language) => <div key={language.name}><dt>{language.name}</dt><dd>{language.proficiency}</dd></div>)}</dl>
        </section>
      </div>

      <Link className="arrow-link cv-more" href="/experience">See the full experience page <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </article>
  );
}
