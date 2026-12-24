import { game, projects, type Shot } from "@/data/projects";
import { board, out, page, script, t } from "@/engineering/shell";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

/** Pictures go through the site's resizer, so a phone never downloads a computer-sized one. */
const resized = (src: string, width: number) => `/_next/image?url=${encodeURIComponent(src)}&amp;w=${width}&amp;q=75`;
const picture = ({ src, alt, ratio }: Shot) => `<li><img src="${resized(src, 640)}" srcset="${[384, 640, 828, 1200].map((width) => `${resized(src, width)} ${width}w`).join(",")}" sizes="${ratio < 1 ? "(max-width:899px) 58vw,22vw" : "(max-width:899px) 92vw,46vw"}" width="1000" height="${Math.round(1000 / ratio)}" alt="${t(alt)}" loading="lazy" decoding="async"></li>`;

/** Working miniatures for the projects that can be tried in a page; the logic is in public/engineering/demo.js. */
const INVOICES = [["Lakshmi Metals", 1800, "same"], ["Nair Papers", 3600, "same"], ["Coast Packaging", 900, "none"], ["City Tools", 5400, "less"]] as const;
const DEMOS: Record<string, { kind: string; title: string; note: string; field: string; examples?: string[] }> = {
  "itc-recon-agent": { kind: "match", title: "Match the invoices", note: "Four invoices from your books, made up for this page. Choose what each supplier reported to the tax office.", field: INVOICES.map(([name, tax, start], index) => `<label class="pick" for="demo${index || ""}"><span><b>${name}</b>₹${tax.toLocaleString("en-IN")} tax</span><select id="demo${index || ""}" data-name="${name}" data-tax="${tax}">${[["same", "Same amount"], ["less", "Half of it"], ["none", "Nothing"]].map(([value, label]) => `<option value="${value}"${value === start ? " selected" : ""}>${label}</option>`).join("")}</select></label>`).join("") },
  "chit-settle-agent": { kind: "chit", title: "Try a bid", note: "Ten members, a pot of ₹1,00,000 and a 5% commission. Move the winning bid and see what the agent would settle.", field: `<label for="demo">Winning bid <b data-value>₹21,000</b></label><input id="demo" type="range" min="1000" max="50000" step="1000" value="21000">` },
  dayflow: { kind: "day", title: "Type a task", note: "This uses the same rules as the app. Nothing is saved.", field: `<label for="demo">Your task</label><input id="demo" type="text" value="Gym tomorrow 6pm 45m" maxlength="120" autocomplete="off">`, examples: ["Gym tomorrow 6pm 45m", "Team call every monday 10am", "Read at 9 for 30m #study !high"] },
  countless: { kind: "price", title: "Type a price", note: "These are the things the app starts with. In the app you choose your own.", field: `<label for="demo">Price in rupees</label><input id="demo" type="text" inputmode="decimal" value="480" maxlength="12" autocomplete="off">`, examples: ["60", "480", "2499"] },
};
const demoOf = (slug: string) => {
  const demo = DEMOS[slug];
  return demo ? `<section class="demo" aria-labelledby="demo-title"><div><h2 id="demo-title">${demo.title}</h2><p>${demo.note}</p></div><form data-demo="${demo.kind}">${demo.field}${demo.examples ? `<div class="keys">${demo.examples.map((text) => `<button type="button" class="key" data-example="${t(text)}">${t(text)}</button>`).join("")}</div>` : ""}<output for="demo"></output></form></section>` : "";
};

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const shots = [...(project.cover ? [project.cover] : []), ...(project.shots ?? [])];
  const tall = shots.filter((shot) => shot.ratio < 1), wide = shots.filter((shot) => shot.ratio >= 1);

  return page({
    title: `${project.title} - Edwin Aby`, description: project.line, path: `/engineering/${slug}`, scene: project.scene, image: `/share/${slug}.jpg`, current: "projects",
    body: `<main id="main" class="case">${board("case-stage")}<div class="case-top"><a class="back" href="/engineering#projects">← All projects</a><h1>${t(project.title)}</h1><p class="line">${t(project.line)}</p><p class="meta">${t([project.made, project.date].filter(Boolean).join(", "))}<br>${t(project.stack.join(", "))}</p><div class="keys">${project.links.map((link, order) => `<a class="key${order ? "" : " main"}" href="${link.href}" ${out}${link.href === game.href ? " data-game" : ""}>${t(link.label)} ↗</a>`).join("")}</div></div>
${demoOf(slug)}
<div class="steps">${project.sections.map((section) => `<section><h2>${t(section.title)}</h2><p>${t(section.text)}</p></section>`).join("")}</div>
${wide.length ? `<ul class="shots">${wide.map(picture).join("")}</ul>` : ""}${tall.length ? `<ul class="shots tall">${tall.map(picture).join("")}</ul>` : ""}
<a class="next" href="/engineering/${next.slug}">Next project<strong>${t(next.title)} <i aria-hidden="true">→</i></strong></a></main>
<dialog aria-label="T-Rex Runner"><form method="dialog"><button class="key">Close the game</button></form><div></div></dialog>${DEMOS[slug] ? script("demo.js") : ""}`,
  });
}
