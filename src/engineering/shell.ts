import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { site } from "@/data/site";
import { style } from "./style";

/* These pages are plain HTML made at build time. They skip the React runtime the media half uses,
   which is why a whole page, 3D board included, is smaller than one photograph. */

/** Makes text safe to place in HTML. Every value from the data files goes through this. */
export const t = (text: string) => text.replace(/[&<>"]/g, (mark) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[mark]!);
/** A script tag whose address changes when the file does, so browsers never keep an old copy. */
export const script = (name: string) => `<script src="/engineering/${name}?v=${createHash("sha1").update(readFileSync(path.join(process.cwd(), "public/engineering", name))).digest("hex").slice(0, 8)}" defer></script>`;
export const out = `target="_blank" rel="noreferrer"`;
export const board = (kind: "stage" | "case-stage") => `<div class="${kind}" aria-hidden="true"><canvas id="board" data-place="side"></canvas></div>`;

type Page = { title: string; description: string; path: string; scene?: string; image?: string; css?: string; body: string; current?: "projects" | "cv"; bare?: boolean };

export function page({ title, description, path: at, scene, image = "/share/engineering.jpg", css = style, body, current, bare }: Page) {
  const menu = [["/engineering#projects", "Projects", "projects"], ["/engineering#music", "Music", ""], ["/engineering/cv", "CV", "cv"], ["/engineering#contact", "Contact", ""]];
  const top = `<a class="skip" href="#main">Skip to content</a><header class="top"><a class="brand" href="/engineering">Edwin Aby</a><nav class="menu" aria-label="Main">${menu.map(([href, label, id]) => `<a class="key" href="${href}"${id && id === current ? ` aria-current="page"` : ""}>${label}</a>`).join("")}</nav><a class="key" href="/media" style="min-height:44px;font-size:16px;padding:0 16px">Media side ↗</a></header>`;
  const foot = `<footer><span>© ${new Date().getFullYear()} Edwin Aby</span><span data-weight hidden>This page took <b></b> to download.</span><a href="/media">See my photographs and films</a></footer>`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${t(title)}</title><meta name="description" content="${t(description)}"><link rel="canonical" href="${site.url}${at}"><meta property="og:title" content="${t(title)}"><meta property="og:description" content="${t(description)}"><meta property="og:type" content="website"><meta property="og:image" content="${site.url}${image}"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="${bare ? "#120605" : "#dfe3e6"}"><link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="preload" href="/engineering/fonts/atkinson-2.woff2" as="font" type="font/woff2" crossorigin><style>${css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "")}</style></head><body${scene ? ` data-scene="${scene}"` : ""}>${bare ? "" : top}${body}${bare ? "" : foot}${script("board.js")}</body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
