import type { ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { script, stamp, styles } from "./assets";
import { resized } from "./photo";

/* The media pages are plain HTML made at build time: no React runtime reaches the browser.
   media.js adds the movement on top; every page reads and links without it. */

export const Mark = () => <span className="mark" aria-label="EA">EA</span>;

type Page = {
  title: string;
  description?: string;
  /** Address of the page, e.g. /media/work */
  path: string;
  /** Sharing card, when it differs from the media side's own. */
  share?: { title: string; description: string; image: string };
  /** Extra things for the head, such as a preload. */
  head?: ReactNode;
  children: ReactNode;
};

const summary = "Edwin Aby is a photographer, videographer and video editor in Kerala: homes and interiors, portraits, events and short films.";
const shareDefault = { title: "Edwin Aby - Frames. Feelings. Stories.", description: "Photography, videography and visual storytelling by Edwin Aby.", image: "/share/media.jpg" };

function Nav({ at }: { at: string }) {
  const here = (href: string) => (at === href || at.startsWith(`${href}/`) ? "page" : undefined);
  return (
    <header className="site-nav">
      <a href="/" className="brand" aria-label="Edwin Aby, front page"><Mark /><span>EDWIN ABY<span className="brand-period">.</span></span></a>
      <button type="button" className="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="primary-navigation"><Menu className="when-closed" aria-hidden="true" /><X className="when-open" aria-hidden="true" /></button>
      <nav id="primary-navigation" className="nav-links" aria-label="Main navigation">
        <span className="side-switch">
          <a href="/media" data-current="true" aria-current={at === "/media" ? "page" : undefined}>Media</a>
          <a href="/engineering" data-current="false" data-plain="">Engineering</a>
        </span>
        {navigation.map((link) => <a key={link.href} href={link.href} aria-current={here(link.href)}>{link.label}</a>)}
        <a className="nav-contact" href="/media/contact">Say hello <ArrowUpRight size={17} aria-hidden="true" /></a>
      </nav>
    </header>
  );
}

function Footer({ at }: { at: string }) {
  const invite = !["/media", "/media/contact", "/media/services"].includes(at);
  return (
    <footer className="site-footer">
      <div className={`footer-main${invite ? "" : " footer-main-quiet"}`}>
        <div>
          {invite
            ? <a className="footer-cta" href="/media/contact">Have a story<br /><i>in mind?</i><ArrowUpRight aria-hidden="true" /></a>
            : <p className="footer-imprint">Frames.<br /><i>Feelings. Stories.</i></p>}
        </div>
        {at !== "/media/contact" && (
          <div className="footer-aside">
            <a href={`mailto:${site.email}`}>{site.email} <ArrowUpRight size={16} aria-hidden="true" /></a>
            {site.whatsappNumber && <a href={`https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>}
            <div className="social-row">
              {site.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label} <ArrowUpRight size={16} aria-hidden="true" /></a>)}
            </div>
          </div>
        )}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Edwin Aby</span>
        <a href="/engineering">See my engineering <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}

// Runs before the page is drawn: marks that scripts work, and applies /media/work?filter=cars without a flash.
// The Work page opens on the best pieces unless the address asks for something else.
const early = `{const d=document.documentElement,f=new URLSearchParams(location.search).get("filter");d.classList.add("js");if(f||location.pathname==="/media/work")d.dataset.filter=/^(all|spaces|portraits|events|films|cars|nature)$/.test(f)?f:"best"}`;
// Fetch a media page as soon as someone reaches for its link.
const speculation = JSON.stringify({ prefetch: [{ where: { href_matches: ["/media", "/media/*"] }, eagerness: "moderate" }] });

/** Wraps a page in the head, header and footer and answers with the finished HTML. */
export async function render({ title, description = summary, path: at, share = shareDefault, head, children }: Page) {
  const { renderToStaticMarkup } = await import("react-dom/server");
  // Photographs are resized for link previews; WhatsApp ignores very large files.
  const card = `${site.url}${share.image.startsWith("/share/") ? share.image : resized(share.image, 1200)}`;
  const document = (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`${site.url}${at}`} />
        <meta property="og:title" content={share.title} />
        <meta property="og:description" content={share.description} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={card} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={share.title} />
        <meta name="twitter:description" content={share.description} />
        <meta name="twitter:image" content={card} />
        <meta name="theme-color" content="#111211" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        {["atkinson", "bodoni", "bodoni-italic"].map((font) => <link key={font} rel="preload" href={`/media/fonts/${font}.woff2`} as="font" type="font/woff2" crossOrigin="" />)}
        {head}
        <script dangerouslySetInnerHTML={{ __html: early }} />
        <link rel="stylesheet" href={`/media/media.css?v=${stamp(styles())}`} />
        <script src={`/media/media.js?v=${stamp(script())}`} defer />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: speculation }} />
      </head>
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="scroll-progress" aria-hidden="true" />
        <Nav at={at} />
        <main id="main"><div className="page-transition">{children}</div></main>
        <Footer at={at} />
      </body>
    </html>
  );
  return new Response(`<!doctype html>${renderToStaticMarkup(document)}`, { headers: { "content-type": "text/html; charset=utf-8" } });
}
