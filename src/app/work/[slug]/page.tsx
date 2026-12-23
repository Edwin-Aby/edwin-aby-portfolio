import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MorphLink } from "@/components/morph-link";
import { PhotoGallery } from "@/components/photo-gallery";
import { chapterOf, mediaFor, work } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() { return work.map((item) => ({ slug: item.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) return { title: "Project" };
  return { title: item.title, description: item.description, openGraph: { title: item.title, description: item.description, images: [mediaFor(item).cover] } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((entry) => entry.slug === slug);
  const item = work[index];
  if (!item) notFound();
  const next = work[(index + 1) % work.length];
  const chapter = chapterOf(item);
  const { cover, video } = mediaFor(item);

  return (
    <article className={`project project--${item.ratio < 1 ? "tall" : "wide"}`}>
      <div className="project-media" style={{ "--ratio": item.ratio } as React.CSSProperties}>
        {video
          ? <video controls playsInline preload="none" poster={cover} aria-label={`${item.title} video`}><source src={video} type="video/mp4" />Your browser does not support embedded video.</video>
          : <div className="project-still"><Image src={cover} alt={item.alt} fill priority sizes="(max-width: 899px) 92vw, 80vw" /></div>}
      </div>
      <div className="project-copy">
        <Link className="arrow-link" href="/work"><ArrowLeft size={18} aria-hidden="true" /> All work</Link>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <dl>
          <div><dt>Chapter</dt><dd><Link href={`/work?filter=${chapter.id}`}>{chapter.label}</Link></dd></div>
          {item.duration && <div><dt>Length</dt><dd>{item.duration}</dd></div>}
          {item.credits?.map((credit) => <div key={`${credit.role}-${credit.name}`}><dt>{credit.role}</dt><dd>{credit.name}</dd></div>)}
        </dl>
        <Link className="solid-link" href="/contact">Make something like this <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      {item.gallery?.length ? <div className="project-photos"><PhotoGallery images={item.gallery} title={item.title} /></div> : null}
      <MorphLink className="project-next" href={`/work/${next.slug}`}>
        <span className="project-next-image" data-morph><Image src={mediaFor(next).cover} alt="" fill sizes="100vw" /></span>
        <span>Next{next.chapter === item.chapter ? "" : `, ${chapterOf(next).label}`}</span><strong>{next.title}</strong><ArrowRight aria-hidden="true" />
      </MorphLink>
    </article>
  );
}
