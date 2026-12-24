import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MorphLink } from "@/components/morph-link";
import { PhotoGallery } from "@/components/photo-gallery";
import { chapterLabel } from "@/data/cards";
import { filmFiles, toCard, work } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() { return work.map((item) => ({ slug: item.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) return { title: "Project" };
  return { title: item.title, description: item.description, openGraph: { title: item.title, description: item.description, images: [toCard(item).cover] } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((entry) => entry.slug === slug);
  const item = work[index];
  if (!item) redirect("/work"); // older links, for work that was renamed or taken down
  const next = work[(index + 1) % work.length];
  const { cover, length } = toCard(item);
  const film = filmFiles(item.slug);

  const copy = (
    <div className="project-copy">
      <Link className="arrow-link" href="/work"><ArrowLeft size={18} aria-hidden="true" /> All work</Link>
      <h1>{item.title}</h1>
      <p>{item.description}</p>
      <dl>
        <div><dt>Kind of work</dt><dd><Link href={`/work?filter=${item.chapter}`}>{chapterLabel(item.chapter)}</Link></dd></div>
        {length && <div><dt>{item.photos ? "Series" : "Length"}</dt><dd>{length}</dd></div>}
        {item.credits?.map((credit) => <div key={`${credit.role}-${credit.name}`}><dt>{credit.role}</dt><dd>{credit.name}</dd></div>)}
      </dl>
      <Link className="solid-link" href="/contact">Make something like this <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
  );

  return (
    <article className={`project project--${item.ratio <= 1 ? "tall" : "wide"}`}>
      {item.photos ? <PhotoGallery photos={item.photos} title={item.title}>{copy}</PhotoGallery> : <>
        <div className="project-media" style={{ "--ratio": item.ratio } as React.CSSProperties}>
          <video controls playsInline preload="none" poster={cover} aria-label={`${item.title} video`}><source src={film.hd} type={'video/mp4; codecs="av01.0.08M.08, mp4a.40.2"'} /><source src={film.standard} type="video/mp4" />Your browser does not support embedded video.</video>
        </div>
        {copy}
      </>}
      <MorphLink className="project-next" href={`/work/${next.slug}`}>
        <span className="project-next-image" data-morph><Image src={toCard(next).cover} alt="" fill sizes="100vw" /></span>
        <span>Next{next.chapter === item.chapter ? "" : `, ${chapterLabel(next.chapter)}`}</span><strong>{next.title}</strong><ArrowRight aria-hidden="true" />
      </MorphLink>
    </article>
  );
}
