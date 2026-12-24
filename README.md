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
- `/work` — selected films and photographs, sorted into six kinds of work
- `/services` — photography, moving image and editing services
- `/about` — personal story, creative/technical practice, skills, interests and languages
- `/experience` — grouped, expandable experience
- `/cv` — one-column CV with a PDF download
- `/contact` — inquiry form that opens a reviewed email draft plus approved contact links
- `/films` — redirect to Work
- `/work/[slug]` — optional project detail, gallery and click-to-play video

## Where the photographs and films are, and how to change them

Everything on the Work page is listed in `src/data/work.ts`, in the order it appears. The pictures themselves are in `public/`:

| What | Folder |
|---|---|
| Photographs | `public/photos/<series>/01.jpg`, `02.jpg`, … (01 is the cover) |
| Films | `public/video/<name>-hd.mp4` (AV1, Full HD) and `<name>.mp4` (H.264, for older browsers) |
| Film covers, small thumbnails, hover previews | `public/covers`, `public/thumbs`, `public/previews` |

**Take a photograph out.** Delete its line in `work.ts`. Give the photographs after it their own number as a third value, for example `[3 / 2, "What it shows.", 4]`.

**Add or replace photographs.** Run `python scripts/make-photos.py --from 7 SERIES new.jpg` with the next unused number, then paste the line it prints into that series. For a new series leave out `--from`. Resized photos are kept for 31 days, so never reuse a number that was already published.

**Take a whole piece out.** Delete its entry in `work.ts`. Old links to it lead to the Work page.

**Add a film.** Put the original in `public/videos/` (kept on this PC only), add a line for it in `scripts/make-media.py` (file, start, end, cover time, preview time) and run `python scripts/make-media.py`. Then add it to `work.ts`. The script is kept off the public repo because it lists original file names.

`featured: true` shows a piece in the strip on Home. The kinds of work are in `src/data/cards.ts`. Describe only what the picture shows, and do not name clients, companies or events. Check with `npm run build`, then commit and push: the site updates by itself.

## Edit profile and CV content

- `src/data/site.ts` contains shared brand/contact data and image paths.
- `src/data/experience.ts` contains editable roles, group, year, skills, education, skills and language proficiency. Add dates, durations, locations and descriptions only when verified.
- `public/documents/edwin-aby-combined-cv.pdf` is printed from `/cv` in Chrome. Print it again (Save as PDF, no headers) after changing the CV data.

Do not add a home address or birth details. The current email and WhatsApp contact were explicitly supplied by Edwin.

## Design, accessibility and hosting

See [docs/design-system.md](docs/design-system.md) for the Contact Sheet / Darkroom Red tokens, typography and motion. The site uses Bodoni Moda for headlines and Atkinson Hyperlegible Next for reading text (both downloaded at build time and served from this site), Next Image and the existing Motion for React setup. Navigation is keyboard operable, galleries have keyboard controls, and reduced-motion preferences are respected. There is no paid CMS, analytics, media host, external font API or paid plugin.

The app can run on a free Vercel Hobby deployment. Cloudflare Pages requires a compatible Next.js adapter. Provider limits can change; check current terms before deploying. No deployment has been made as part of this work.
