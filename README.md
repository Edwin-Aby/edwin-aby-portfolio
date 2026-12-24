# EDWIN ABY — Frames. Feelings. Stories.

An original editorial photography and video portfolio built around Edwin’s visual practice and technical background. The identity is **Contact Sheet / Darkroom Red**: warm paper, ink, one safelight red, and a photographic index that connects still image, moving image and personal perspective.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run typecheck` for TypeScript validation and `npm run build` for an optimized production build.

## Site map

- `/` — cinematic home and entry points
- `/work` — every film and photograph, sorted into seven chapters
- `/services` — photography, moving image and editing services
- `/about` — personal story, creative/technical practice, skills, interests and languages
- `/experience` — grouped, expandable experience
- `/cv` — one-column CV with a PDF download
- `/contact` — inquiry form that opens a reviewed email draft plus approved contact links
- `/films` — redirect to Work
- `/work/[slug]` — optional project detail, gallery and click-to-play video

## Add a video or photograph

**Photographs.** Run `python scripts/make-photos.py SLUG first.jpg second.jpg ...` (needs Pillow). It writes `public/photos/SLUG/01.jpg` onwards and the thumbnail, without hidden camera or location data. Then add a `series(...)` entry to `src/data/work.ts` with each shape and an honest `alt`; the first photograph is the cover. Resized photos are kept for 31 days, so never reuse a published file number. To add to a series, run `python scripts/make-photos.py --from 13 SLUG extra.jpg ...` with the next unused number and paste the printed lines, which carry that number as a third value. To take a photo out, delete its line and file, and give the photos after it their own numbers.

**Videos.**

1. Put the original video in `public/videos/` (kept on this PC only) and add a line for it in `scripts/make-media.py`: slug, file name, cover time and preview start in seconds.
2. Run `python scripts/make-media.py`. It makes the web copy, cover, thumbnail and silent five-second preview, all named after the slug. The script is kept off the public repo because it lists original file names.
3. Add the work to `src/data/work.ts`: title, chapter, shape (`ratio`), running time, an honest description and an `alt`.
4. `featured: true` shows it in the short strip on Home. When they are wider than the screen, scrolling pulls the strip sideways.

The seven chapters and the order of the Work page live in the same file. Descriptions state only what the film shows. Do not invent names, clients, credits, dates or results. Full videos never autoplay.

## Edit profile and CV content

- `src/data/site.ts` contains shared brand/contact data and image paths.
- `src/data/experience.ts` contains editable roles, group, year, skills, education, skills and language proficiency. Add dates, durations, locations and descriptions only when verified.
- `docs/content-inventory.md` records what was supplied, conflicting title variants, and actual local media found.
- `public/documents/edwin-aby-combined-cv.pdf` is printed from `/cv` in Chrome. Print it again (Save as PDF, no headers) after changing the CV data.

Do not add a home address or birth details. The current email and WhatsApp contact were explicitly supplied by Edwin.

## Design, accessibility and hosting

See [docs/design-system.md](docs/design-system.md) for the Contact Sheet / Darkroom Red tokens, typography and motion. The site uses Bodoni Moda for headlines and Atkinson Hyperlegible Next for reading text (both downloaded at build time and served from this site), Next Image and the existing Motion for React setup. Navigation is keyboard operable, galleries have keyboard controls, and reduced-motion preferences are respected. There is no paid CMS, analytics, media host, external font API or paid plugin.

The app can run on a free Vercel Hobby deployment. Cloudflare Pages requires a compatible Next.js adapter. Provider limits can change; check current terms before deploying. No deployment has been made as part of this work.
