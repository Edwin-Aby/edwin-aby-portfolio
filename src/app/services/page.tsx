import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MorphLink } from "@/components/morph-link";
import { Reveal } from "@/components/reveal";
import { services } from "@/data/services";
import { mediaFor, work } from "@/data/work";

export const metadata: Metadata = { title: "Services", description: "Architecture, interior and commercial photography, walkthrough films, brand films, reels and video editing by Edwin Aby." };

export default function ServicesPage() {
  return (
    <article className="subpage page-wrap services-page">
      <Reveal>
        <h1 className="page-title">A story in<br /><em>the right frame.</em></h1>
        <p className="page-deck">Photography, film and editing for spaces, hospitality, brands and people building something of their own. Each project begins with a conversation.</p>
      </Reveal>
      <ul className="offers">
        {services.map((service) => {
          const example = work.find((item) => item.slug === service.example)!;
          return (
            <li key={service.title} className="offer">
              <MorphLink className="offer-example" href={`/work/${example.slug}`}>
                <span className="offer-image" data-morph><Image src={mediaFor(example).cover} alt={example.alt} fill sizes="(max-width: 640px) 86vw, 30vw" /></span>
                <span>{example.duration ? "Watch" : "See"} {example.title}</span>
              </MorphLink>
              <div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <p>Good for {service.for}.</p>
                <Link className="arrow-link" href={`/contact?service=${encodeURIComponent(service.title)}`} aria-label={`Ask about ${service.title}`}>Ask about this <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
            </li>
          );
        })}
      </ul>
      <section className="services-end"><div><h2>Let’s find<br /><em>its point of view.</em></h2></div><Link href="/contact">Tell me about it <ArrowUpRight size={18} aria-hidden="true" /></Link></section>
    </article>
  );
}
