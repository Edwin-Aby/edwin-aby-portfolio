# EDWIN ABY — Frames. Feelings. Stories.

Edwin’s portfolio in two halves: photography and film at `/media`, engineering at `/engineering`. The identity is **Contact Sheet / Darkroom Red**: warm paper, ink, one safelight red, and a photographic index that connects still image, moving image and personal perspective.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run typecheck` for TypeScript validation and `npm run build` for an optimized production build.

## Site map

- `/` — front page with two doors, Media and Engineering
- `/media` — photography and film home, with `/media/work`, `/media/work/[slug]`, `/media/services`, `/media/about`, `/media/experience`, `/media/cv` and `/media/contact`
- `/engineering` — engineering home with the playable game and the project list, plus `/engineering/[slug]` for each project and `/engineering/cv`
- Older addresses such as `/work` and `/contact` forward to their `/media` page (`next.config.ts`)

## How the pages are made

Every page is plain HTML written at build time by a route handler, with no React in the browser. That keeps the engineering home, 3D board included, at about 55 KB, and the media pages' script at about 9 KB.

| Half | Pages | Look and behaviour |
|---|---|---|
| Media | `src/app/media` | `src/media` (`media.css`, `media.js`, shared parts) |
| Engineering | `src/app/engineering` | `src/engineering/style.ts`, `public/engineering/board.js` (the 3D board, drum machine), `demo.js` (the four try-it demos) |
| Front page | `src/app/route.ts` | in the same file |

## Add or change an engineering project

Everything on the engineering side is in `src/data/projects.ts`, in the order it appears. Copy an entry, change the text and links, and put its pictures in `public/engineering/<slug>/` (`cover.jpg` is the main one). Use only facts and numbers from the project itself. The engineering CV fills itself from the same file.

## Where the photographs and films are, and how to change them

Everything on the Work page is listed in `src/data/work.ts`, in the order it appears. The pictures themselves are in `public/`:

| What | Folder |
|---|---|
| Photographs | `public/photos/<series>/01.jpg`, `02.jpg`, … (01 is the cover) |
| Films | `public/video/<name>-hd.mp4` (AV1, Full HD) and `<name>.mp4` (H.264, for older browsers) |
| Film covers, small thumbnails, hover previews | `public/covers`, `public/thumbs`, `public/previews` |
| Tiny grey pictures for the red sheet on Home | `public/sheet`, made by `python scripts/make-sheet.py` after adding a film or series |

**Take a photograph out.** Delete its line in `work.ts`. Give the photographs after it their own number as a third value, for example `[3 / 2, "What it shows.", 4]`.

**Add or replace photographs.** Run `python scripts/make-photos.py --from 7 SERIES new.jpg` with the next unused number, then paste the line it prints into that series. For a new series leave out `--from`. Resized photos are kept for 31 days, so never reuse a number that was already published.

**Change the best twelve.** The Work page opens on the pieces listed in `best` at the end of `src/data/work.ts`, in that order.

**Camera details.** `src/data/camera.json` holds the camera and settings shown in the photo viewer, by series and number. Read them from the original file; leave a photograph out if they are not known.

**Link previews.** Pictures shown when a page is shared are in `public/share` (1200 × 630). Work pages use their own cover.

**Take a whole piece out.** Delete its entry in `work.ts`. Old links to it lead to the Work page.

**Add a film.** Put the original in `public/videos/` (kept on this PC only), add a line for it in `scripts/make-media.py` (file, start, end, cover time, preview time) and run `python scripts/make-media.py`. Then add it to `work.ts`. The script is kept off the public repo because it lists original file names.

`featured: true` shows a piece in the strip on Home. The kinds of work are in `src/data/cards.ts`. Describe only what the picture shows, and do not name clients, companies or events. Check with `npm run build`, then commit and push: the site updates by itself.

## Edit profile and CV content

- `src/data/site.ts` contains shared brand/contact data and image paths.
- `src/data/experience.ts` contains editable roles, group, year, skills, education, skills and language proficiency. Add dates, durations, locations and descriptions only when verified.
- `public/documents/edwin-aby-combined-cv.pdf` is printed from `/media/cv` in Chrome, and `edwin-aby-engineering-cv.pdf` from `/engineering/cv`. Print them again (Save as PDF, no headers) after changing the CV data.

Do not add a home address or birth details. The current email and WhatsApp contact were explicitly supplied by Edwin.

## Design, accessibility and hosting

See [docs/design-system.md](docs/design-system.md) for the Contact Sheet / Darkroom Red tokens, typography and motion. The site uses Bodoni Moda for headlines and Atkinson Hyperlegible Next for reading text (small copies kept in `public/media/fonts` and `public/engineering/fonts`, both under the SIL Open Font License). Next resizes the photographs. Navigation is keyboard operable, galleries have keyboard controls, and reduced-motion preferences are respected. There is no paid CMS, analytics, media host, external font API or paid plugin.

The app can run on a free Vercel Hobby deployment. Cloudflare Pages requires a compatible Next.js adapter. Provider limits can change; check current terms before deploying.
