import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { chapterLabel } from "@/data/cards";
import { filmFiles, toCard, work, type Photo as Shot } from "@/data/work";
import { Photo, resized, srcSet } from "@/media/photo";
import { render } from "@/media/shell";

export const dynamic = "force-static";
export const dynamicParams = true;

export function generateStaticParams() { return work.map((item) => ({ slug: item.slug })); }

/** Splits the photographs into full rows of similar height (widths adding up to about three times the height), in order. */
function intoRows(photos: Shot[]) {
  const best: { cost: number; from: number }[] = [{ cost: 0, from: 0 }];
  for (let end = 1; end <= photos.length; end++) {
    best[end] = { cost: Infinity, from: 0 };
    for (let from = end - 1, width = 0; from >= 0; from--) {
      width += photos[from].ratio;
      const cost = best[from].cost + Math.log(width / 3) ** 2;
      if (cost < best[end].cost) best[end] = { cost, from };
    }
  }
  const rows: Shot[][] = [];
  for (let end = photos.length; end > 0; end = best[end].from) rows.unshift(photos.slice(best[end].from, end));
  return rows.flatMap((row) => { const width = row.reduce((sum, photo) => sum + photo.ratio, 0); return row.map((photo) => ({ photo, share: photo.ratio / width, gaps: row.length - 1 })); });
}

/** A link to the large file, so it opens without scripts; with them it opens the full-screen viewer. */
function Open({ photo, sizes, first, className = "" }: { photo: Shot; sizes: string; first?: boolean; className?: string }) {
  return <a className={`photo-open ${className}`} href={resized(photo.src, 2400)} data-open="" aria-label={`Open full screen: ${photo.alt}`}><Photo src={photo.src} alt={photo.alt} sizes={sizes} first={first} /></a>;
}

/** The first photograph large, then the words (children), then the rest. Any of them opens the full-screen viewer. */
function Gallery({ photos, title, children }: { photos: Shot[]; title: string; children: React.ReactNode }) {
  const [lead, ...rest] = photos;
  // Phones pair upright photographs. An odd one out takes the full width, so no gap is left beside it.
  const upright = rest.filter((photo) => photo.ratio <= 1.2);
  const alone = upright.length % 2 ? upright[upright.length - 1] : undefined;
  return <>
    <div className="project-media" style={{ "--ratio": lead.ratio } as React.CSSProperties}>
      <Open photo={lead} className="project-still" sizes="(max-width: 899px) 92vw, 80vw" first />
    </div>
    {children}
    {rest.length > 0 && <ul className="photo-rows">
      {intoRows(rest).map(({ photo, share, gaps }) => <li key={photo.src} data-wide={photo.ratio > 1.2 || photo === alone} style={{ "--ratio": photo.ratio, "--share": share, "--gaps": gaps } as React.CSSProperties}>
        <Open photo={photo} sizes={`(max-width: 899px) ${photo.ratio > 1.2 || photo === alone ? 92 : 46}vw, ${Math.ceil(share * 92)}vw`} />
      </li>)}
    </ul>}
    <dialog className="viewer" aria-label={`${title}, photographs`}>
      <ul className="viewer-track" tabIndex={-1}>
        {photos.map((photo) => <li key={photo.src}><img className="fill" data-src={resized(photo.src, 1920)} data-srcset={srcSet(photo.src)} sizes="100vw" alt={photo.alt} data-camera={photo.camera?.join(", ")} decoding="async" /></li>)}
      </ul>
      <div className="viewer-bar">
        <p aria-live="polite">{lead.alt}</p>
        {photos.length > 1 && <>
          <button type="button" data-step="-1" aria-label="Previous photograph"><ArrowLeft size={20} aria-hidden="true" /></button>
          <button type="button" data-step="1" aria-label="Next photograph"><ArrowRight size={20} aria-hidden="true" /></button>
        </>}
        <button type="button" data-close="" aria-label="Close"><X size={20} aria-hidden="true" /></button>
      </div>
    </dialog>
  </>;
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = work.findIndex((entry) => entry.slug === slug);
  const item = work[index];
  // Older links, for work that was renamed or taken down.
  if (!item) return new Response(null, { status: 307, headers: { location: "/media/work" } });
  const next = work[(index + 1) % work.length];
  const { cover, length } = toCard(item);
  const film = filmFiles(item.slug);
  const poster = resized(cover, 828);
  const cameras = [...new Set(item.photos?.flatMap((photo) => photo.camera?.[0] ?? []))];

  const copy = (
    <div className="project-copy">
      <a className="arrow-link" href="/media/work?filter=all"><ArrowLeft size={18} aria-hidden="true" /> All work</a>
      <h1>{item.title}</h1>
      <p>{item.description}</p>
      <dl>
        <div><dt>Kind of work</dt><dd><a href={`/media/work?filter=${item.chapter}`}>{chapterLabel(item.chapter)}</a></dd></div>
        {length && <div><dt>{item.photos ? "Series" : "Length"}</dt><dd>{length}</dd></div>}
        {cameras.length > 0 && <div><dt>Camera</dt><dd>{cameras.join(", ")}</dd></div>}
        {item.credits?.map((credit) => <div key={`${credit.role}-${credit.name}`}><dt>{credit.role}</dt><dd>{credit.name}</dd></div>)}
      </dl>
      <a className="solid-link" href="/media/contact">Make something like this <ArrowUpRight size={18} aria-hidden="true" /></a>
    </div>
  );

  return render({
    title: `${item.title} - Edwin Aby`,
    description: item.description,
    path: `/media/work/${item.slug}`,
    share: { title: item.title, description: item.description, image: cover },
    head: item.photos ? undefined : <link rel="preload" as="image" href={poster} fetchPriority="high" />,
    children: (
      <article className={`project project--${item.ratio <= 1 ? "tall" : "wide"}`}>
        {item.photos ? <Gallery photos={item.photos} title={item.title}>{copy}</Gallery> : <>
          <div className="project-media" style={{ "--ratio": item.ratio } as React.CSSProperties}>
            <video controls playsInline preload="none" poster={poster} aria-label={`${item.title} video`}><source src={film.hd} type={'video/mp4; codecs="av01.0.08M.08, mp4a.40.2"'} /><source src={film.standard} type="video/mp4" />Your browser does not support embedded video.</video>
          </div>
          {copy}
        </>}
        <a className="project-next" href={`/media/work/${next.slug}`} data-morph-link="">
          <span className="project-next-image" data-morph=""><Photo src={toCard(next).cover} alt="" sizes="100vw" /></span>
          <span>Next{next.chapter === item.chapter ? "" : `, ${chapterLabel(next.chapter)}`}</span><strong>{next.title}</strong><ArrowRight aria-hidden="true" />
        </a>
      </article>
    ),
  });
}
