import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/media/reveal";
import { Photo } from "@/media/photo";
import { services } from "@/data/services";
import { toCard, work } from "@/data/work";
import { render } from "@/media/shell";

export const dynamic = "force-static";


function ServicesPage() {
  return (
    <article className="subpage page-wrap services-page">
      <Reveal>
        <h1 className="page-title">A story in<br /><em>the right frame.</em></h1>
        <p className="page-deck">Photography, film and editing for spaces, hospitality, brands and people building something of their own. Each project begins with a conversation.</p>
      </Reveal>
      <ul className="offers">
        {services.map((service) => {
          const example = work.find((item) => item.slug === service.example)!, photo = service.photo ? example.photos![service.photo - 1] : { src: toCard(example).cover, alt: example.alt };
          return (
            <li key={service.title} className="offer">
              <a data-morph-link="" className="offer-example" href={`/media/work/${example.slug}`}>
                <span className="offer-image" data-morph=""><Photo src={photo.src} alt={photo.alt} sizes="(max-width: 640px) 86vw, 30vw" /></span>
                <span>{example.duration ? "Watch" : "See"} {example.title}</span>
              </a>
              <div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <p>Good for {service.for}.</p>
                <a className="arrow-link" href={`/media/contact?service=${encodeURIComponent(service.title)}`} aria-label={`Ask about ${service.title}`}>Ask about this <ArrowUpRight size={18} aria-hidden="true" /></a>
              </div>
            </li>
          );
        })}
      </ul>
      <section className="services-end"><div><h2>Let’s find<br /><em>its point of view.</em></h2></div><a href="/media/contact">Tell me about it <ArrowUpRight size={18} aria-hidden="true" /></a></section>
    </article>
  );
}

export function GET() {
  return render({
    title: "Services - Edwin Aby",
    description: "Architecture, interior and commercial photography, walkthrough films, brand films, reels and video editing by Edwin Aby.",
    path: "/media/services",
    children: <ServicesPage />,
  });
}
