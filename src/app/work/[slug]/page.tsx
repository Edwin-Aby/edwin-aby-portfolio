import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaSlot } from "@/components/media-slot";
import { PhotoGallery } from "@/components/photo-gallery";
import { work } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() { return work.map((item) => ({ slug: item.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) return { title: "Project" };
  const cover = item.poster ?? item.image;
  return { title: item.title, description: item.description, openGraph: { title: item.title, description: item.description, images: cover ? [cover] : undefined } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((entry) => entry.slug === slug);
  const item = work[index];
  if (!item) notFound();
  const next = work[(index + 1) % work.length];
  const nextCover = next.poster ?? next.image;
  const tall = item.aspectRatio === "vertical" || item.aspectRatio === "portrait";

  return (
    <article className={`project project--${tall ? "tall" : "wide"}`}>
      <div className="project-media">
        {item.video
          ? <video controls playsInline preload="none" poster={item.poster} aria-label={`${item.title} video`}><source src={item.video} type={item.videoMimeType ?? "video/mp4"} />Your browser does not support embedded video.</video>
          : <MediaSlot label={item.category} image={item.image} poster={item.poster} alt={item.alt ?? item.title} className="project-still" />}
      </div>
      <div className="project-copy">
        <Link className="arrow-link" href="/work"><ArrowLeft size={18} aria-hidden="true" /> All work</Link>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <dl>
          <div><dt>Type</dt><dd>{item.category}</dd></div>
          {item.format && <div><dt>Format</dt><dd>{item.format}</dd></div>}
          {item.year && <div><dt>Year</dt><dd>{item.year}</dd></div>}
          {item.role && <div><dt>Edwin’s role</dt><dd>{item.role}</dd></div>}
          {item.details?.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}
          {item.credits?.map((credit) => <div key={`${credit.role}-${credit.name}`}><dt>{credit.role}</dt><dd>{credit.name}</dd></div>)}
        </dl>
        {item.externalUrl && <a className="arrow-link" href={item.externalUrl} target="_blank" rel="noreferrer">View the video <ArrowUpRight size={18} aria-hidden="true" /></a>}
        <Link className="solid-link" href="/contact">Make something like this <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      {item.gallery?.length ? <div className="project-photos"><PhotoGallery images={item.gallery} title={item.title} /></div> : null}
      {next !== item && (
        <Link className="project-next" href={`/work/${next.slug}`}>
          {nextCover && <Image src={nextCover} alt="" fill sizes="100vw" />}
          <span>Next project</span><strong>{next.title}</strong><ArrowRight aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
