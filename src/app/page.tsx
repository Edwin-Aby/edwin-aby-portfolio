import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ContactStrip } from "@/components/contact-strip";
import { CopyEmail } from "@/components/copy-email";
import { HeroPhotograph } from "@/components/hero-photograph";
import { Reveal } from "@/components/reveal";
import { WaysIn, type WayIn } from "@/components/ways-in";
import { site } from "@/data/site";
import { work } from "@/data/work";

const waysIn: WayIn[] = [
  { name: "Frames", detail: "Photography, held still.", href: "/work?filter=photography", image: "/images/hero/raft.jpg", alt: "" },
  { name: "Feelings", detail: "Images, sound, time.", href: "/work?filter=moving-image", image: "/video-posters/kayaltheeram-valluvassery.jpg", alt: "" },
  { name: "Stories", detail: "A creative eye, a technical mind.", href: "/about", image: site.profilePortrait, alt: "" },
];

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="home-title">
      <HeroPhotograph />
      <div className="hero-copy">
        <h1 id="home-title"><span><span>Edwin</span></span> <span><span><i>Aby</i></span></span></h1>
        <div className="hero-line">
          <p>{site.tagline}</p>
          <p>{site.role}</p>
          <Link className="arrow-link" href="#work">See the work <ArrowDown size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
    <div id="work"><ContactStrip items={work.filter((item) => item.featured && (item.poster || item.image))} /></div>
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
