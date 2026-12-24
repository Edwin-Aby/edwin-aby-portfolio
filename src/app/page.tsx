import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ContactSheet } from "@/components/contact-sheet";
import { ContactStrip } from "@/components/contact-strip";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";
import { WaysIn, type WayIn } from "@/components/ways-in";
import { site } from "@/data/site";
import { chapters } from "@/data/cards";
import { toCard, work } from "@/data/work";

// One row per kind of work, each with the cover of its first piece.
const cards = work.map(toCard);
const waysIn: WayIn[] = chapters.map((chapter) => ({ name: chapter.label, detail: chapter.intro, href: `/work?filter=${chapter.id}`, image: cards.find((item) => item.chapter === chapter.id)!.cover }));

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

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    <ContactSheet items={mixed} start={opening}>
        <h1 id="home-title"><span><span>Edwin</span></span> <span><span><i>Aby</i></span></span></h1>
        <div className="hero-line">
          <p>{site.tagline}</p>
          <p>{site.role}</p>
          <Link className="arrow-link" href="#work">See the work <ArrowDown size={18} aria-hidden="true" /></Link>
        </div>
    </ContactSheet>
    <ContactStrip items={work.filter((item) => item.featured).map(toCard)} />
    <section className="ways-section" aria-labelledby="ways-title">
      <h2 id="ways-title">What I <i>shoot.</i></h2>
      <WaysIn items={waysIn} />
    </section>
    <section className="practice" aria-labelledby="practice-title">
      <Reveal>
        <h2 id="practice-title">Intuition<br />meets <i>intention.</i></h2>
        <div className="practice-body">
          <p>Behind the viewfinder is a mind that wants to know how things work. Edwin moves between photography, filmmaking and editing, with a technical foundation in Computer Science and Business Systems.</p>
          <div className="practice-actions">
            <Link className="arrow-link" href="/about">About Edwin <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className="arrow-link" href="/experience">Experience &amp; CV <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="closing" aria-labelledby="closing-title">
      <h2 id="closing-title">Let’s make<br /><i>something felt.</i></h2>
      <div className="closing-actions"><Link className="solid-link" href="/contact">Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></Link><CopyEmail email={site.email} /></div>
    </section>
  </>;
}
