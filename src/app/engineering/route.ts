import { education, music } from "@/data/experience";
import { award, game, moreProjects, projects, toolkit } from "@/data/projects";
import { site } from "@/data/site";
import { board, out, page, t } from "@/engineering/shell";

export const dynamic = "force-static";

const linkedIn = site.socials.find((social) => social.label === "LinkedIn")!.href;
const NOTES = ["C", "D", "E", "G", "A", "C", "D", "E"];

export function GET() {
  const list = projects.map((project, index) => {
    const main = project.links[0];
    const play = main.href === game.href ? " data-game" : "";
    return `<section data-scene="${project.scene}"${index === 0 ? ` id="projects"` : ""} aria-labelledby="${project.slug}"><h2 id="${project.slug}"><a href="/engineering/${project.slug}">${t(project.title)}</a></h2><p>${t(project.line)}</p>${project.proof ? `<p class="proof">${t(project.proof)}</p>` : ""}<p class="meta">${t(project.stack.join(", "))}</p><div class="keys"><a class="key main" href="/engineering/${project.slug}">${["chit-settle-agent", "dayflow", "countless"].includes(project.slug) ? "Try it" : "How it works"}<span class="sr">: ${t(project.title)}</span> →</a><a class="key" href="${main.href}" ${out}${play}>${t(main.label)} ↗</a></div></section>`;
  }).join("");

  return page({
    title: "Edwin Aby - Engineering",
    description: "Edwin Aby builds AI agents, Android apps and web apps. Second-year Computer Science and Business Systems student in Kochi.",
    path: "/engineering", scene: "wave",
    body: `${board("stage")}<main id="main"><div class="scenes">
<section data-scene="wave"><h1>I build AI agents, Android apps and web apps.</h1><p>I’m a second-year ${t(education.qualification.replace("B.Tech - ", ""))} student in Kochi, looking for a software or AI internship.</p><div class="keys"><a class="key main" href="#projects">See the projects ↓</a><a class="key" href="/engineering/cv">Read my CV</a></div><p class="meta">The board is live. Press a key and it plays.</p></section>
${list}
<section data-scene="six" aria-label="Hackathon result"><p class="big">6th</p><p>of ${t(award.place.replace("6th of ", ""))} ${t(award.what)}</p><div class="keys"><a class="key" href="/engineering/itc-recon-agent">See the finale projects →</a></div></section>
<section data-scene="beat" id="music" aria-labelledby="music-title"><h2 id="music-title">I also play drums and keys.</h2><p>I compose a little too, though I’m taking a break from it. My college ran a six-month Music Technology course, with film composer Jakes Bejoy as mentor and organiser, and I took it.</p><div class="keys"><button type="button" class="key main" data-beat aria-pressed="false"><span>Play the beat</span></button></div><div class="piano" role="group" aria-label="Eight notes to play">${NOTES.map((name, index) => `<button type="button" class="key" data-note aria-label="${name}, note ${index + 1}">${name}</button>`).join("")}</div><p class="meta">Press the pads on the board to change the beat.</p></section>
<section data-scene="hello" id="contact" aria-labelledby="contact-title"><h2 id="contact-title">Say hi.</h2><p>For an internship, a project or a question about anything here.</p><div class="keys"><a class="key main" href="mailto:${site.email}?subject=${encodeURIComponent("From your engineering portfolio")}">Email me ↗</a><button type="button" class="key" data-copy="${site.email}">Copy my email</button><a class="key" href="${linkedIn}" ${out}>LinkedIn ↗</a><a class="key" href="${site.github}" ${out}>GitHub ↗</a></div></section>
</div>
<section class="plain" aria-labelledby="tools-title"><h2 id="tools-title">What I work with</h2><dl class="rows">${toolkit.map((group) => `<div><dt>${t(group.label)}</dt><dd>${t(group.items.join(", "))}</dd></div>`).join("")}${moreProjects.map((project) => `<div><dt><a href="${project.href}" ${out}>${t(project.title)}</a></dt><dd>${t(project.line)} ${t(project.stack)}.</dd></div>`).join("")}<div><dt>Music</dt><dd>${t(music.title)}. ${t(music.course)}.</dd></div></dl></section></main>
<dialog aria-label="T-Rex Runner"><form method="dialog"><button class="key">Close the game</button></form><div></div></dialog>`,
  });
}
