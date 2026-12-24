import { ArrowDown, ArrowUpRight, Copy, Check, Pause, Play } from "lucide-react";
import { chapterLabel, chapters, type ChapterId } from "@/data/cards";
import { site } from "@/data/site";
import { toCard, work } from "@/data/work";
import { Photo, resized, srcSet } from "@/media/photo";
import { Preview } from "@/media/preview";
import { Reveal } from "@/media/reveal";
import { render } from "@/media/shell";

export const dynamic = "force-static";

const cards = work.map(toCard);
// One row per kind of work, each with the cover of its first piece.
/** One wide photograph for each kind of work, and the part that must stay in view when a phone crops it square. */
const faces: Record<ChapterId, [src: string, focus: string]> = {
  spaces: ["/covers/waterside-house.jpg", "50% 36%"],
  portraits: ["/photos/bridal-portraits/01.jpg", "72% 50%"],
  events: ["/photos/stage-dance/01.jpg", "82% 50%"],
  films: ["/covers/behind-the-camera.jpg", "45% 50%"],
  cars: ["/photos/car-show/01.jpg", "45% 50%"],
  nature: ["/photos/morning-fog/01.jpg", "20% 50%"],
};
const waysIn = chapters.map((chapter) => ({ name: chapter.label, detail: chapter.intro, href: `/media/work?filter=${chapter.id}`, image: faces[chapter.id][0], focus: faces[chapter.id][1] }));

const person = {
  "@context": "https://schema.org", "@type": "Person", name: "Edwin Aby", url: site.url, jobTitle: ["Photographer", "Videographer", "Video editor"],
  image: `${site.url}${site.profilePortrait}`, sameAs: site.socials.map((social) => social.href),
};

// Wide frames spread between tall ones, with the opening photograph in the middle of the sheet.
const opening = "raft";
const wide = cards.filter((item) => item.ratio > 1 && item.slug !== opening);
const tall = cards.filter((item) => item.ratio <= 1);
const mixed = wide.flatMap((item, index) => [...tall.slice(Math.round((index * tall.length) / wide.length), Math.round(((index + 1) * tall.length) / wide.length)), item]);
mixed.splice(Math.round(mixed.length / 2), 0, cards.find((item) => item.slug === opening)!);

/* The opening photograph. An upright phone only sees its middle, so it gets a file cut to that middle
   (public/media/raft-phone.webp, 27% to 71% of the width); the whole picture follows once the visitor scrolls. */
const upright = "(max-aspect-ratio: 13/20)";
const wider = "(min-aspect-ratio: 13/20)";
const blank = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const raft = "/images/hero/raft.jpg";
const raftSizes = "(max-aspect-ratio: 3/2) 150vh, 100vw";
const raftAlt = "A person paddling a bamboo raft across bright water, framed by dark leaves";

function ContactSheet() {
  const first = mixed.find((item) => item.slug === opening)!; // the frame the loupe opens on
  return (
    <section className="sheet" aria-labelledby="home-title">
      <span id="work" className="sheet-anchor" />
      <div className="sheet-stage">
        <div className="sheet-camera">
          <div className="sheet-area">
            <ul data-ready="false">
              {mixed.map((item) => (
                <li key={item.slug} data-slug={item.slug} data-ratio={item.ratio} data-thumb={item.thumb} data-preview={item.preview} data-title={item.title} data-meta={`${chapterLabel(item.chapter)}${item.length ? `, ${item.length}` : ""}`}>
                  <a href={`/media/work/${item.slug}`} draggable={false} aria-label={`${item.title}, ${chapterLabel(item.chapter)}`}><img src={`/sheet/${item.slug}.webp`} alt="" draggable={false} loading="lazy" decoding="async" /></a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sheet-print">
          <div className="sheet-print-settle">
            <picture>
              <source media={upright} srcSet={blank} data-later={resized(raft, 828)} />
              <img className="print-full" src={resized(raft, 1920)} srcSet={srcSet(raft)} sizes={raftSizes} alt={raftAlt} fetchPriority="high" />
            </picture>
            <picture>
              <source media={wider} srcSet={blank} />
              <source type="image/avif" srcSet="/media/raft-phone.avif" />
              <img className="print-phone" src="/media/raft-phone.webp" alt="" fetchPriority="high" />
            </picture>
          </div>
          <span className="sheet-print-red" aria-hidden="true" />
        </div>
        <span className="sheet-shade" aria-hidden="true" />
        <span className="hero-safelight" aria-hidden="true" />
        <span className="hero-dark" aria-hidden="true" />

        <div className="hero-copy">
          <h1 id="home-title"><span><span>Edwin</span></span> <span><span><i>Aby</i></span></span></h1>
          <div className="hero-line">
            <p>{site.tagline}</p>
            <p>{site.role}</p>
            <a className="arrow-link" href="#work">See the work <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="loupe-plane" aria-hidden="true" />

        <div className="sheet-caption">
          <a href={`/media/work/${first.slug}`}>
            <strong>{first.title}</strong>
            <span>{chapterLabel(first.chapter)}</span>
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
          <button type="button" aria-label="Stop the loupe moving by itself"><Pause size={18} className="when-closed" aria-hidden="true" /><Play size={18} className="when-open" aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <section className="strip" aria-labelledby="strip-title">
      <div className="strip-stage">
        <header className="strip-head">
          <h2 id="strip-title">Start <i>with these.</i></h2>
          <a className="arrow-link" href="/media/work?filter=all">See all work <ArrowUpRight size={18} aria-hidden="true" /></a>
        </header>
        <div className="strip-viewport">
          <ul className="strip-track">
            {work.filter((item) => item.featured).map(toCard).map((item, index) => (
              <li key={item.slug} className="strip-frame" style={{ "--ratio": item.ratio } as React.CSSProperties} data-selected={index === 0}>
                <a href={`/media/work/${item.slug}`} draggable={false} data-morph-link="">
                  <span className="strip-print">
                    <span className="strip-image" data-morph=""><Preview poster={item.cover} preview={item.preview} alt={item.alt} sizes="(max-width: 899px) 70vw, 40vw" /></span>
                    <svg className="pencil-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M60 2.5C28 .5 4 3 2.4 22c-1.3 20-1.2 45 .5 63 1 11 14 12.5 44 12.8 34 .4 49.5-1.5 50.7-14 1.6-20 1.4-46 .2-66C96.9 4.5 78 1.5 38 4.2" />
                    </svg>
                  </span>
                  <span className="strip-caption"><strong>{item.title}</strong><span>{chapterLabel(item.chapter)}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function GET() {
  return render({
    title: "Edwin Aby - Photography and film",
    path: "/media",
    head: <>
      <link rel="preload" as="image" type="image/avif" href="/media/raft-phone.avif" media={upright} fetchPriority="high" />
      <link rel="preload" as="image" imageSrcSet={srcSet(raft)} imageSizes={raftSizes} media={wider} fetchPriority="high" />
    </>,
    children: <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <ContactSheet />
      <Strip />
      <section className="ways-section" aria-labelledby="ways-title">
        <h2 id="ways-title">What I <i>shoot.</i></h2>
        <div className="ways">
          <nav className="ways-list" aria-label="Kinds of work">
            {waysIn.map((item, index) => (
              <a key={item.name} href={item.href} data-active={index === 0}>
                <span className="ways-thumb"><Photo src={item.image} alt="" sizes="160px" focus={item.focus} /></span>
                <span className="ways-name">{item.name}</span>
                <span className="ways-detail">{item.detail}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="ways-print" aria-hidden="true">
            {waysIn.map((item, index) => <Photo key={item.name} src={item.image} alt="" sizes="42vw" focus={item.focus} active={index === 0} />)}
          </div>
        </div>
      </section>
      <section className="practice" aria-labelledby="practice-title">
        <Reveal>
          <h2 id="practice-title">Intuition<br />meets <i>intention.</i></h2>
          <div className="practice-body">
            <p>Behind the viewfinder is a mind that wants to know how things work. Edwin moves between photography, filmmaking and editing.</p>
            <div className="practice-actions">
              <a className="arrow-link" href="/media/about">About Edwin <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a className="arrow-link" href="/media/experience">Experience &amp; CV <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </Reveal>
      </section>
      <section className="closing" aria-labelledby="closing-title">
        <h2 id="closing-title">Let’s make<br /><i>something felt.</i></h2>
        <div className="closing-actions">
          <a className="solid-link" href="/media/contact">Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></a>
          <button type="button" className="copy-email" data-copy={site.email}><Copy size={18} className="when-closed" aria-hidden="true" /><Check size={18} className="when-open" aria-hidden="true" /><span aria-live="polite">Copy email</span></button>
        </div>
      </section>
    </>,
  });
}
