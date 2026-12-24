import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ContactSheet } from "@/components/contact-sheet";
import { ContactStrip } from "@/components/contact-strip";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";
import { WaysIn, type WayIn } from "@/components/ways-in";
import { site } from "@/data/site";
import { mediaFor, work } from "@/data/work";

const waysIn: WayIn[] = [
  { name: "Frames", detail: "Photography, held still.", href: "/work?filter=photography", image: "/images/hero/raft.jpg", alt: "" },
  { name: "Feelings", detail: "Teasers and short films.", href: "/work?filter=films", image: mediaFor(work.find((item) => item.slug === "ymi-office-bearers")!).cover, alt: "" },
  { name: "Stories", detail: "A creative eye, a technical mind.", href: "/about", image: site.profilePortrait, alt: "" },
];

// People and places named in the work itself, each linked to a piece that shows them.
const names = [
  ["PSB Architects", "psb-architects-thrissur-exterior"], ["Valluvassery Builders", "kayaltheeram-valluvassery"], ["Concepts Design Studio", "concepts-maradu-house"],
  ["GoExotic", "goexotic-unvault-lab-reel"], ["Unvault", "goexotic-design-challenge-1"], ["Acero", "acero-kitchens-wardrobes"], ["Ahanas", "ahanas-ranch-villa"],
  ["Likhith & Elna Concepts", "skyline-legend-living"], ["Uplivo", "uplivo-portrait-reel"], ["YMI", "ymi-office-bearers"], ["Overdrive Racing", "overdrive-racing-team-film"],
  ["Kerala Innovation Festival", "kerala-innovation-festival-2025"], ["MUNIC", "munic-2025"], ["Assisi MUN", "assisi-mun-2025"], ["SSET MUN", "ssetmun-photographs"], ["GLCE MUN", "glce-mun-2026"], ["IDEA MUN", "idea-mun-2026"],
];

const person = {
  "@context": "https://schema.org", "@type": "Person", name: "Edwin Aby", url: site.url, jobTitle: ["Photographer", "Videographer", "Video editor"],
  image: `${site.url}${site.profilePortrait}`, sameAs: site.socials.map((social) => social.href),
};

// Wide frames spread between tall ones, with the opening photograph in the middle of the sheet.
const opening = "raft-black-and-white";
const wide = work.filter((item) => item.ratio > 1 && item.slug !== opening);
const tall = work.filter((item) => item.ratio <= 1);
const mixed = wide.flatMap((item, index) => [...tall.slice(Math.round((index * tall.length) / wide.length), Math.round(((index + 1) * tall.length) / wide.length)), item]);
mixed.splice(Math.round(mixed.length / 2), 0, work.find((item) => item.slug === opening)!);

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
    <ContactStrip items={work.filter((item) => item.featured)} />
    <section className="names" aria-labelledby="names-title">
      <h2 id="names-title">Names in <i>the frame.</i></h2>
      <ul>{names.map(([name, slug]) => <li key={name}><Link href={`/work/${slug}`}>{name}</Link></li>)}</ul>
    </section>
    <section className="ways-section" aria-labelledby="ways-title">
      <h2 id="ways-title">Three ways into a <i>story.</i></h2>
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
