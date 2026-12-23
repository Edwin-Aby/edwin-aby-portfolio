# EDWIN ABY — design system

## Direction: Contact Sheet / Darkroom Red

**On this site, the three words in Edwin’s own tagline become three ways into his practice.** Frames leads to photography; Feelings to moving image; Stories to the person and the thinking behind the work. The index and frame numbering borrow from the working language of photography, not from a reference portfolio.

### Three concepts considered

| Direction | Composition and palette | Strength | Limitation |
|---|---|---|---|
| **Contact Sheet / Darkroom Red** *(selected)* | Ink, warm paper and one safelight vermilion; an oversized name over a monochrome photograph of a raft; the tagline becomes three navigable modes. | Belongs to photographic practice, lets real work replace slots naturally, and connects visual work with technical thinking. | It will become much more persuasive when Edwin supplies his own images. |
| **Monsoon Ledger** | Pale mineral paper, weather-led photo essays, serif captions and red annotations. | Anchors the identity in a real local landscape and suits still photography. | Risks making the whole brand about weather when Edwin’s practice is broader. |
| **Edit Suite / Signal** | Dark compact technical typography, horizontal sequences, muted green and signal red. | Makes the creative/technical combination explicit and suits filmmaking. | Can read as a software interface and subordinate the emotion in the work. |

### Why this direction

A contact sheet is a photographic tool: several possible frames sit beside one another before the maker chooses what a story is. That structure connects stills, motion, and creative/technical judgment. Red is a single darkroom/signal accent, not a luxury-gold treatment. Warm paper gives the photography breathing room; ink lets the photography stay central. The temporary image is a credited Kerala monsoon landscape used only as a visual reference, never a portfolio credit.

### Independent design principles studied

Across the researched photographer and filmmaker portfolios (Andy Whitlatch, Nicholas Langer, Derek Wiesehahn, Emily Roberts Creative, Jason Van Bruggen, and Simon Stock), the useful principles were: let the maker’s point of view lead; keep stills, motion, and personal practice easy to find; let imagery carry more weight than interface decoration; and let categories reflect the practice. These are principles only. No composition, palette, card, navigation, or section sequence is copied from any one site.

### Audit of the previous implementation

- **Remove:** Night Orchid’s plum/lilac/persimmon combination; angular geometric placeholder illustration; thin decorative boxes around each image; repeated mono labels; the generic split name-and-image hero; repeated soft reveal motion.
- **Retain:** App Router and route foundations, empty work data collection, real CV facts with unconfirmed dates omitted, keyboard skip link, visible focus, reduced-motion behavior, responsive menu, local media slots, and Motion for React.
- **Redesign:** Establish the portfolio as a photographic index; put one large photograph in the hero; reserve actual work area as contact-sheet frames; distinguish each page by purpose; concentrate animation on the photo arrival, staged scroll reveals, and responsive navigation.

## Tokens

| Role | Value | Use |
|---|---|---|
| Ink | `#111211` | Main stage and navigation |
| Raised ink | `#191a18` | Footer and supporting stages |
| Warm paper | `#e8e5dc` | Editorial reading surfaces |
| Paper shade | `#d5d2c8` | Secondary light surface |
| Safelight | `#ef4d36` | Navigation, links, index and emphasis |
| Quiet ink | `#9c9a92` | Metadata and secondary notes |

Typography: Bodoni Moda speaks in headlines only. Atkinson Hyperlegible Next, drawn for the Braille Institute so letters are hard to confuse, carries everything meant to be read, at 15px or larger. Both have open licences and are self-hosted through `next/font`. `src/app/studio.css` holds layout and motion; `src/app/reading.css` loads last and sets all reading text and the CV.

## Motion and access

The one big moment is Home: the raft photograph develops, then scrolling pulls the camera back until it is a single frame on a red safelit contact sheet of all the work. A loupe shows any frame in full colour and plays its silent preview; it can be paused. On Work, frames are exposed from red to colour as they scroll in, and a chosen picture grows into the video on its page (browsers without view transitions get an ordinary link). Reduced-motion preferences remove all of this. Navigation is keyboard operable and controls are labelled. There is no custom cursor, Lenis or paid plugin. Full videos never autoplay; previews are off with reduced motion or data saver.

## Content and media rules

`src/data/work.ts` remains the only source for project cards. Empty is the honest state until Edwin adds original projects. Any photo in `public/images/references/` is editorial research only; the Home photograph is `public/images/hero/raft.jpg`, a web-size copy of `cover.png` (original kept). Do not turn reference images into fake project examples.

Photo series: a large first print, the words, then the rest in rows that keep every shape. Any photograph opens a full-screen viewer (a native dialog with a scroll-snap track) that works by swipe, arrow keys or buttons. Services shows each service beside a work that proves it, and its link fills in the service on the contact form.
