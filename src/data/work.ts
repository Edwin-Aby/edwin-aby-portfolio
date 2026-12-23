export const chapters = [
  { id: "homes", label: "Homes & Interiors", intro: "Houses, rooms and the light that moves through them." },
  { id: "showrooms", label: "Showrooms & Brands", intro: "Spaces built to sell something, filmed so you want to walk in." },
  { id: "people", label: "People & Voices", intro: "One person, one thought, straight to the lens." },
  { id: "films", label: "Teasers & Short Films", intro: "Small stories with a build-up and a payoff." },
  { id: "campus", label: "Campus", intro: "Workshops, races, robes and the noise around them." },
  { id: "mun", label: "Model UN", intro: "Conferences, campaigns and the people behind the placards." },
  { id: "photography", label: "Photography", intro: "Held still." },
] as const;
export type ChapterId = typeof chapters[number]["id"];
export const chapterOf = (item: WorkItem) => chapters.find((chapter) => chapter.id === item.chapter)!;

export type GalleryImage = { src: string; alt: string };
export type WorkItem = {
  slug: string;
  title: string;
  chapter: ChapterId;
  /** Width divided by height of the picture. */
  ratio: number;
  /** Running time. Leave out for photographs. */
  duration?: string;
  /** Photographs only. Videos use the files named after their slug (see mediaFor). */
  image?: string;
  /** Shown in the short strip on Home. */
  featured?: boolean;
  description: string;
  alt: string;
  credits?: { role: string; name: string }[];
  gallery?: GalleryImage[];
};

/** Every video has four files, all named after its slug. `scripts/make-media.py` creates them from the original. */
export function mediaFor(item: WorkItem) {
  if (item.image) return { cover: item.image, thumb: `/video-thumbs/${item.slug}.webp` };
  return {
    cover: `/video-covers/${item.slug}.jpg`,
    thumb: `/video-thumbs/${item.slug}.webp`,
    preview: `/video-previews/${item.slug}.mp4`,
    video: `/video-web/${item.slug}.mp4`,
  };
}

const TALL = 9 / 16;
const WIDE = 16 / 9;

// Titles and descriptions state only what the films themselves show. Order here is the order on the Work page.
export const work: WorkItem[] = [
  // Homes & Interiors
  { slug: "psb-architects-thrissur-exterior", title: "PSB Architects / Thrissur House", chapter: "homes", ratio: TALL, duration: "0:47", featured: true, description: "A walk through a house in Thrissur by PSB Architects, from the gate and staircase to the kitchen and living room.", alt: "A woman walking down an open timber staircase in a bright house." },
  { slug: "kayaltheeram-valluvassery", title: "Kayaltheeram / Valluvassery", chapter: "homes", ratio: TALL, duration: "0:26", featured: true, description: "A house with a steep gabled roof beside the backwaters, filmed for Valluvassery Builders.", alt: "A boat on calm backwaters framed by palms and greenery." },
  { slug: "concepts-maradu-house", title: "Concepts Design Studio / Maradu", chapter: "homes", ratio: TALL, duration: "0:39", description: "A gabled house in Maradu by Concepts Design Studio, with its garden, plunge pool and double-height living room.", alt: "A woman sitting at the edge of a round stone pool in a garden." },
  { slug: "psb-architects-interior-reel", title: "PSB Architects / Interiors", chapter: "homes", ratio: TALL, duration: "0:36", description: "The rooms of the PSB Architects house in Thrissur: stone, warm wood and a double-height dining space.", alt: "A warm, wood-panelled living room with illuminated display shelves." },
  { slug: "ahanas-ranch-villa", title: "Ahanas / Ranch Villa", chapter: "homes", ratio: TALL, duration: "0:25", description: "Quiet, still frames of a villa interior for Ahanas: leather, green fabric, books and curved steps.", alt: "Curved stone steps leading to a staircase under pendant lights." },
  { slug: "skyline-legend-living", title: "The Legend Sky Mansions / Living Room", chapter: "homes", ratio: TALL, duration: "0:40", description: "A slow morning in an apartment living room styled by Likhith & Elna Concepts.", alt: "A woman in white reflected in a large round mirror." },
  { slug: "skyline-legend-bedroom", title: "The Legend Sky Mansions / Bedroom", chapter: "homes", ratio: TALL, duration: "0:29", description: "The bedroom and balcony of the same apartment, for Likhith & Elna Concepts.", alt: "A bedroom with a wood panel wall and soft daylight." },

  // Showrooms & Brands
  { slug: "goexotic-unvault-lab-reel", title: "GoExotic / Unvault Lab", chapter: "showrooms", ratio: TALL, duration: "0:23", featured: true, description: "A showroom reel for GoExotic, designed by Unvault.", alt: "A white car in the GoExotic showroom." },
  { slug: "acero-kitchens-wardrobes", title: "Acero / Kitchens & Wardrobes", chapter: "showrooms", ratio: TALL, duration: "1:00", description: "Kitchens, wardrobes and the small details inside them, at the Acero showroom.", alt: "A kitchen with a stone island opening on to greenery." },
  { slug: "goexotic-interior", title: "GoExotic / Interior", chapter: "showrooms", ratio: TALL, duration: "0:30", description: "The meeting rooms and mirrored showroom floor of GoExotic, designed by Unvault.", alt: "A timber meeting table looking out on to a car showroom." },
  { slug: "goexotic-design-challenge-1", title: "GoExotic / Design Challenge 1", chapter: "showrooms", ratio: TALL, duration: "0:26", description: "Unvault explains how a stretch ceiling and mirrors answered the showroom’s low height.", alt: "A designer speaking between two cars in a showroom." },
  { slug: "goexotic-design-challenge-2", title: "GoExotic / Design Challenge 2", chapter: "showrooms", ratio: TALL, duration: "0:53", description: "The second design problem at the GoExotic showroom, told by Unvault.", alt: "A designer standing beside a car, explaining a detail in the ceiling." },
  { slug: "goexotic-teaser", title: "GoExotic / Teaser", chapter: "showrooms", ratio: TALL, duration: "0:05", description: "Five seconds to announce the GoExotic showroom.", alt: "The GoExotic showroom front with cars parked below the sign." },

  // People & Voices
  { slug: "uplivo-portrait-reel", title: "Uplivo / Portrait Reel 1", chapter: "people", ratio: TALL, duration: "0:42", description: "A close, conversational reel made for Uplivo.", alt: "A woman with long dark hair speaking to the camera against a red wall." },
  { slug: "uplivo-portrait-reel-2", title: "Uplivo / Portrait Reel 2", chapter: "people", ratio: 1012 / 1920, duration: "0:59", description: "A spoken reel for Uplivo, filmed against deep green leaves.", alt: "A woman in a blue headscarf seated in front of dense green leaves." },

  // Teasers & Short Films
  { slug: "ymi-office-bearers", title: "YMI 2026–27 / New Office Bearers", chapter: "films", ratio: WIDE, duration: "1:00", description: "A moody, widescreen introduction to YMI’s new office bearers.", alt: "Sunglasses resting on a car bonnet in red light.", credits: [{ role: "A film by", name: "Edwin and Elvin" }] },
  { slug: "ymi-we-are-coming", title: "YMI 2026–27 / We Are Coming", chapter: "films", ratio: 1080 / 1918, duration: "0:21", description: "Silhouettes, smoke and one set of headlights: a teaser for YMI 2026–27.", alt: "Silhouettes standing in front of car headlights at night." },
  { slug: "ymi-he-is-coming", title: "YMI 2026–27 / He Is Coming", chapter: "films", ratio: WIDE, duration: "0:37", description: "A newspaper, a phone call and a wait: a teaser for YMI 2026–27.", alt: "A bearded man on a sofa listening closely to a phone call." },

  // Campus
  { slug: "rset-samavarthana-graduation-robe-promo", title: "RSET Samavarthana / Graduation Robe", chapter: "campus", ratio: WIDE, duration: "0:54", description: "A promotional video for the RSET Samavarthana graduation robe.", alt: "A graduate walking through a bright campus hall." },
  { slug: "weldverse-26", title: "Weldverse ’26", chapter: "campus", ratio: 3 / 4, duration: "0:15", description: "Sparks, masks and steel from the Weldverse ’26 workshop at RSET.", alt: "A person grinding metal in a workshop, throwing a line of sparks." },
  { slug: "strategia-26", title: "Strategia / Gensys ’26", chapter: "campus", ratio: TALL, duration: "0:25", description: "Teams at work during Strategia, a Gensys ’26 competition at RSET.", alt: "Students leaning together over a desk in a computer lab." },
  { slug: "fkdc-workshop-blessing", title: "FKDC / Workshop Blessing", chapter: "campus", ratio: TALL, duration: "0:35", description: "The inaugural blessing at the FKDC workshop, and the work on the frame around it.", alt: "An angle grinder throwing bright orange sparks in a workshop." },
  { slug: "overdrive-racing-team-film", title: "Overdrive Racing / Team Film", chapter: "campus", ratio: WIDE, duration: "2:36", description: "Meet Team Overdrive Racing: the people, the vehicle and the machine shop at RSET.", alt: "Students working at a row of green lathes in a machine shop." },
  { slug: "voicehunt-26-teaser", title: "VoiceHunt ’26 / Teaser", chapter: "campus", ratio: WIDE, duration: "0:40", description: "A loud, torn-paper teaser for VoiceHunt at RSET.", alt: "A singer on stage in front of a huge red and turquoise projection." },

  // Model UN
  { slug: "mun-photojournalists", title: "For the MUN Photojournalists", chapter: "mun", ratio: WIDE, duration: "1:15", description: "A short, voiced film about life behind the conference camera, dedicated to fellow MUN photojournalists.", alt: "A photographer raising a camera to his eye." },
  { slug: "munic-2026-venue-tour", title: "MUNIC 2026 / Venue Tour", chapter: "mun", ratio: TALL, duration: "1:03", description: "A quick tour of the committees and rooms of MUNIC 2026.", alt: "A presenter in front of an escalator under the words MUNIC 2026." },
  { slug: "munic-2025", title: "MUNIC 2025 / Conference Film", chapter: "mun", ratio: WIDE, duration: "3:11", description: "The full story of the MUNsters International Conference 2025, from first speech to final gavel.", alt: "A speaker addressing a panel at a conference." },
  { slug: "munic-2026-lift-promo", title: "MUNIC 2026 / The Lift", chapter: "mun", ratio: 1920 / 1070, duration: "0:15", description: "A lift, a question about registering, and the wrong answer. A promo for MUNIC 2026.", alt: "Two people standing side by side in a steel lift." },
  { slug: "munic-2026-stay-tuned", title: "MUNIC 2026 / Stay Tuned", chapter: "mun", ratio: TALL, duration: "0:12", description: "Twelve seconds to announce the date and the venue.", alt: "A MUNIC 2026 conference sign held up in a hallway." },
  { slug: "assisi-mun-2025", title: "Assisi MUN 2025 / Official Film", chapter: "mun", ratio: WIDE, duration: "1:20", description: "Speeches, notes and gavels at Assisi MUN 2025.", alt: "A wooden gavel on a desk in a full classroom." },
  { slug: "assisi-mun-closing", title: "Assisi MUN 2026 / Closing Film", chapter: "mun", ratio: 3840 / 2140, duration: "1:09", description: "Looking back on Assisi MUN 2026 at its closing.", alt: "Organisers on stage beside an Assisi MUN banner." },
  { slug: "sket-mun-camp-2026", title: "SKET MUN Camp 2026", chapter: "mun", ratio: TALL, duration: "0:44", description: "Learning to debate around one long table at the SKET MUN Camp.", alt: "Students with country placards around a long conference table." },
  { slug: "model-un-france-argentina", title: "Model UN / France v Argentina", chapter: "mun", ratio: WIDE, duration: "0:19", description: "Two delegates, one World Cup argument.", alt: "Two delegates holding France and Argentina placards in front of a red curtain." },

  // Photography
  { slug: "raft-black-and-white", title: "Raft / Black and White", chapter: "photography", ratio: 2560 / 1707, image: "/images/hero/raft.jpg", description: "A person paddles a bamboo raft across bright water, seen through dark leaves.", alt: "A person paddling a bamboo raft across bright water, framed by dark leaves." },
];
