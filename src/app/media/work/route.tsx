import { ArrowUpRight } from "lucide-react";
import { chapters } from "@/data/cards";
import { best, toCard, work } from "@/data/work";
import { Preview } from "@/media/preview";
import { Reveal } from "@/media/reveal";
import { render } from "@/media/shell";

export const dynamic = "force-static";

const kinds = chapters.map((chapter) => ({ ...chapter, items: work.filter((item) => item.chapter === chapter.id).map(toCard) })).filter((group) => group.items.length);
const groups = [{ id: "best", label: "The best twelve", intro: "If you only have a minute, start here.", items: best.map(toCard) }, ...kinds];

export function GET() {
  return render({
    title: "Work - Edwin Aby",
    description: "Selected photographs and films by Edwin Aby: homes and spaces, portraits, events, short films, cars and nature.",
    path: "/media/work",
    children: (
      <article className="subpage work-page">
        <Reveal><h1 className="page-title">Selected <em>work.</em></h1><p className="page-deck">Photographs and films. Tap one to see more.</p></Reveal>
        <div className="filter-start" />
        <div className="work-filters" role="group" aria-label="Choose a kind of work">
          {[{ id: "best", label: "Best", count: best.length }, { id: "all", label: "All", count: work.length }, ...kinds.map((group) => ({ id: group.id, label: group.label, count: group.items.length }))].map((option) => <button type="button" key={option.id} data-id={option.id} aria-pressed={option.id === "best"}>{option.label} <span>{option.count}</span></button>)}
        </div>
        <p className="sr-only" aria-live="polite" />
        <div className="chapters">
          {groups.map((group, groupIndex) => (
            <section key={group.id} className="chapter" data-chapter={group.id} aria-labelledby={`chapter-${group.id}`}>
              <header><h2 id={`chapter-${group.id}`}>{group.label}</h2><p>{group.intro}</p></header>
              <ul className="frames">
                {group.items.map((item) => (
                  <li key={item.slug} data-wide={item.ratio > 1} style={{ "--ratio": item.ratio } as React.CSSProperties}>
                    <a className="work-card" href={`/media/work/${item.slug}`} data-morph-link="">
                      <div className="work-card-media" data-morph="" style={{ aspectRatio: item.ratio }}>
                        <Preview poster={item.cover} preview={item.preview} alt={item.alt} sizes={item.ratio > 1 ? "(max-width: 899px) 92vw, 50vw" : "(max-width: 899px) 46vw, 24vw"} />
                      </div>
                      <div className="work-card-info"><h3>{item.title}</h3>{item.length && <span>{item.length}</span>}</div>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="work-invite"><a className="arrow-link" href="/media/services">See the services <ArrowUpRight size={18} aria-hidden="true" /></a></div>
      </article>
    ),
  });
}
