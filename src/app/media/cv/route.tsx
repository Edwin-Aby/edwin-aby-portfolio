import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowDownToLine, ArrowUpRight, Printer } from "lucide-react";
import { chronologicalExperience, education, languages, music, skills } from "@/data/experience";
import { site } from "@/data/site";
import { render } from "@/media/shell";

export const dynamic = "force-static";


const skillGroups = [
  { label: "Creative", items: skills.creative },
  { label: "Software", items: skills.tools },
  { label: "Working with people", items: skills.professional },
];

const readable = (href: string) => href.replace(/^https:\/\/(www\.)?/, "");

function CvPage() {
  const hasDownload = existsSync(path.join(process.cwd(), "public", site.cvPath));
  return (
    <article className="cv-page page-wrap">
      <header className="cv-intro">
        <h1 className="page-title">Curriculum <em>vitae.</em></h1>
        <div className="cv-actions">
          {hasDownload && <a className="solid-link" href={site.cvPath} download>Download PDF <ArrowDownToLine size={18} aria-hidden="true" /></a>}
          <button className="quiet-button" type="button" data-print="">Print <Printer size={18} aria-hidden="true" /></button>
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
          <div className="cv-role"><h4>{education.qualification.replace(" - ", ", ")}</h4><span className="cv-date">{education.years}</span><p>{education.institution}</p></div>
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
          <h3>Music</h3>
          <div className="cv-role"><h4>{music.title}</h4><p>{music.course}. {music.detail}</p></div>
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

      <a className="arrow-link cv-more" href="/media/experience">See the full experience page <ArrowUpRight size={18} aria-hidden="true" /></a>
    </article>
  );
}

export function GET() {
  return render({
    title: "CV - Edwin Aby",
    description: "Edwin Aby’s CV: photography, video, media leadership and technical study.",
    path: "/media/cv",
    children: <CvPage />,
  });
}
