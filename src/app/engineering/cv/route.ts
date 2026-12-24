import { existsSync } from "node:fs";
import path from "node:path";
import { chronologicalExperience, education, languages, music } from "@/data/experience";
import { award, moreProjects, projects, toolkit } from "@/data/projects";
import { site } from "@/data/site";
import { page, t } from "@/engineering/shell";

export const dynamic = "force-static";

const readable = (href: string) => href.replace(/^https:\/\/(www\.)?/, "");
const entry = (title: string, when: string | undefined, text: string) => `<li><h3>${t(title)}</h3>${when ? `<span>${t(when)}</span>` : ""}<p>${t(text)}</p></li>`;
const role = (id: string) => chronologicalExperience.find((item) => item.id === id)!;

export function GET() {
  const pdf = existsSync(path.join(process.cwd(), "public", site.engineeringCvPath));
  const links = [`${site.url}/engineering`, site.github, site.socials.find((social) => social.label === "LinkedIn")!.href];
  const lead = (id: string) => { const item = role(id); return entry(item.role, item.dateDisplay, item.organization); };
  return page({
    title: "Engineering CV - Edwin Aby", description: "Edwin Aby’s engineering CV: AI agents, Android and web projects, study, tools and team roles.", path: "/engineering/cv", current: "cv",
    body: `<main id="main" class="cv"><div class="cv-head"><div><h1>Edwin Aby</h1><p>Second-year engineering student who builds AI agents, Android apps and web apps. Looking for a software development or AI internship.</p></div>${pdf ? `<a class="key main no-print" href="${site.engineeringCvPath}" download>Download PDF ↓</a>` : ""}</div>
<div class="links"><span style="display:inline-flex;align-items:center">Kochi, Kerala</span><a href="mailto:${site.email}">${site.email}</a>${links.map((href) => `<a href="${href}">${readable(href)}</a>`).join("")}</div>
<section><h2>Education</h2><ul>${entry(education.qualification.replace(" - ", ", "), education.years, `${education.institution}, Kochi. CGPA ${education.cgpa}. Coursework: ${education.coursework.join(", ")}.`)}</ul></section>
<section><h2>Achievements</h2><ul>${entry(award.title, award.date, `${award.where}. ${award.place} finalist teams, from more than 1,000 participants across all rounds.`)}${entry("Solo builder, TechX CogniCraft 2026", "Dec 2026", "RSET. Built and shipped Countless, an assistive money app.")}</ul></section>
<section><h2>Projects</h2><ul>${projects.map((project) => entry(project.title, project.date, `${project.line}${project.proof ? ` ${project.proof}` : ""} ${project.stack.join(", ")}.`)).join("")}${moreProjects.map((project) => entry(project.title, project.date, `${project.line} ${project.stack}.`)).join("")}</ul></section>
<section><h2>Skills</h2><dl>${toolkit.map((group) => `<div><dt>${t(group.label)}</dt><dd>${t(group.items.join(", "))}</dd></div>`).join("")}</dl></section>
<section><h2>Experience and leadership</h2><ul>${lead("tedxrset")}${entry("Documentation and Marketing Team", role("overdrive").dateDisplay, "Overdrive Racing, RSET. Worked with the engineering sub-teams on the kart design report in IEEE format, and made the submission videos.")}${lead("gensys")}${lead("voicehunt")}</ul></section>
<section><h2>Music</h2><ul>${entry(music.title, undefined, `${music.course}. ${music.detail}`)}</ul></section>
<section><h2>Spoken languages</h2><dl>${languages.map((language) => `<div><dt>${t(language.name)}</dt><dd>${t(language.proficiency)}</dd></div>`).join("")}</dl></section>
<p class="no-print" style="padding-top:20px"><a href="/media/cv">See my photography and film CV</a></p></main>`,
  });
}
