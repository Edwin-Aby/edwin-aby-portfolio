import camera from "./camera.json";
import { chapters, type Card, type ChapterId } from "./cards";

export type Photo = { src: string; alt: string; /** Width divided by height. */ ratio: number; /** Camera, then its settings, read from the original file. */ camera?: string[] };
export type WorkItem = {
  slug: string;
  title: string;
  chapter: ChapterId;
  /** Width divided by height of the picture. */
  ratio: number;
  /** Running time. Leave out for photographs. */
  duration?: string;
  /** Photographs only; the first one is the cover. */
  photos?: Photo[];
  /** Shown in the short strip on Home. */
  featured?: boolean;
  description: string;
  alt: string;
  credits?: { role: string; name: string }[];
};

/** Every film has files named after its slug. `scripts/make-media.py` creates them from the original. */
export const filmFiles = (slug: string) => ({ hd: `/video/${slug}-hd.mp4`, standard: `/video/${slug}.mp4` });

export function toCard(item: WorkItem): Card {
  const { slug, title, chapter, ratio, alt, photos, duration } = item;
  return {
    slug, title, chapter, ratio, alt,
    length: duration ?? (photos && photos.length > 1 ? `${photos.length} photos` : undefined),
    cover: photos ? photos[0].src : `/covers/${slug}.jpg`,
    thumb: `/thumbs/${slug}.webp`,
    preview: photos ? undefined : `/previews/${slug}.mp4`,
  };
}

/** A photo series: public/photos/<slug>/01.jpg, 02.jpg and so on, listed here in the same order. The first is the cover. */
function series(slug: string, photos: [ratio: number, alt: string, number?: number][]): Pick<WorkItem, "slug" | "ratio" | "alt" | "photos"> {
  return { slug, ratio: photos[0][0], alt: photos[0][1], photos: photos.map(([ratio, alt, number], index) => {
    const name = `${slug}/${String(number ?? index + 1).padStart(2, "0")}`;
    return { ratio, alt, src: `/photos/${name}.jpg`, camera: (camera as Record<string, string[]>)[name] };
  }) };
}

const TALL = 9 / 16;
const WIDE = 16 / 9;

// Order here is the order on the site. Describe what the picture shows; do not name clients, companies or events.
const list: WorkItem[] = [
  // Homes & Spaces
  { slug: "courtyard-house", title: "Courtyard House", chapter: "spaces", ratio: TALL, duration: "0:37", featured: true, description: "A walk through a large family house, from an open timber staircase to the kitchen, the living rooms and the wet stone driveway.", alt: "A woman walking down an open timber staircase in a bright house." },
  { slug: "waterside-house", title: "Waterside House", chapter: "spaces", ratio: TALL, duration: "0:17", featured: true, description: "A house with a steep gabled roof among palms, ending with its lit windows reflected in the water at dusk.", alt: "A gabled house lit from inside, reflected in still water at dusk." },
  { slug: "above-the-water", title: "Apartment Above the Water", chapter: "spaces", ratio: TALL, duration: "0:51", featured: true, description: "An apartment high above the water, from the dining table by the balcony to quiet corners in wood and cane.", alt: "A woman on a balcony above the water, seen past a dining table under brass lamps." },
  { slug: "curved-staircase", title: "The Curved Staircase", chapter: "spaces", ratio: TALL, duration: "0:36", description: "A house built around a sweeping timber and glass staircase, with marble floors, round ceilings and panelled bedrooms.", alt: "A curved timber staircase rising from a marble floor in a tall hall." },
  { slug: "soft-light-house", title: "House of Soft Light", chapter: "spaces", ratio: TALL, duration: "0:52", description: "A family house among palms on a slow day: sheer curtains, dark timber, a bright kitchen and a green courtyard.", alt: "A woman in a pale dress walking past sheer curtains beside a dark dining table." },
  { slug: "gabled-house", title: "Gabled House", chapter: "spaces", ratio: TALL, duration: "0:29", description: "A gabled house and its garden, plunge pool and double-height living room.", alt: "A woman sitting at the edge of a round stone pool in a garden." },
  { slug: "timber-and-marble", title: "Timber and Marble", chapter: "spaces", ratio: TALL, duration: "0:28", description: "A house in warm timber and pale marble, from the lit shelves of the living room to the garden outside.", alt: "A long marble dining table under a timber balcony in a double-height room." },
  { slug: "quiet-villa", title: "Quiet Villa", chapter: "spaces", ratio: TALL, duration: "0:22", featured: true, description: "Still, unhurried frames of a villa interior: leather, green fabric, books and curved steps.", alt: "Curved stone steps leading to a staircase under pendant lights." },
  { slug: "apartment-living-room", title: "Apartment, Living Room", chapter: "spaces", ratio: TALL, duration: "0:30", description: "A slow morning in an apartment living room.", alt: "A woman in white opening the curtains of a living room." },
  { slug: "apartment-bedroom", title: "Apartment, Bedroom", chapter: "spaces", ratio: TALL, duration: "0:20", description: "The bedroom of the same apartment: soft daylight, linen and small rituals.", alt: "A bedroom with a wood panel wall and soft daylight." },
  { slug: "kitchens-and-wardrobes", title: "Kitchens and Wardrobes", chapter: "spaces", ratio: TALL, duration: "0:35", featured: true, description: "A timber kitchen, a dark walk-in wardrobe and a pale country kitchen, seen as someone uses them.", alt: "A pale kitchen with a mint fridge and an orange pendant lamp over the table." },
  { slug: "restobar-at-night", title: "Restobar at Night", chapter: "spaces", ratio: TALL, duration: "0:31", description: "A bar and restaurant after dark: neon, cocktails, a flaming wok and a pool table by the windows.", alt: "A long bar with lit shelves and blue seats under curved ceiling lights." },
  { slug: "showroom-office", title: "Showroom, Behind the Glass", chapter: "spaces", ratio: TALL, duration: "0:18", description: "The meeting room and office of a car showroom, all timber and leather, with the cars on the other side of the glass.", alt: "A long timber meeting table with leather chairs under a square lamp." },
  { slug: "designer-on-ceilings", title: "The Designer on Ceilings", chapter: "spaces", ratio: TALL, duration: "0:15", description: "A designer explains how light and mirrors make a low showroom feel taller.", alt: "A designer in a white shirt standing among black cars under a glowing ceiling." },
  { slug: "designer-on-walls", title: "The Designer on Walls", chapter: "spaces", ratio: TALL, duration: "0:47", description: "A designer explains how plain wall units were hidden without losing their cooling.", alt: "A designer in a white shirt leaning on a car, explaining the wall behind him." },
  { title: "Doors and Walls", chapter: "spaces", description: "Old doors, painted walls and tiled roofs along the streets of Fort Kochi.", ...series("doors-and-walls", [
    [1, "Two painted birds on a worn yellow wall, either side of an old wooden door.", 2],
    [3 / 2, "A red wall with a small white door and a dark green window.", 1],
    [1, "Three blue doors under faded yellow arches."],
    [1, "Pink bougainvillea climbing past a clock on a cream building."],
    [1, "A slate-blue double door in a white wall, with green leaves beside it."],
    [1, "A dark timber gate beside an arched window in an ochre wall."],
  ]) },
  { title: "Car Showroom, Photographs", chapter: "spaces", featured: true, description: "A car showroom from the glowing ceiling and mirrors to the meeting room.", ...series("showroom-interiors", [
    [3 / 2, "A white car seen head-on beneath rows of ceiling light."],
    [3 / 2, "Cars lined up under a glowing ceiling, repeated in the showroom mirrors."],
    [3 / 2, "A long timber meeting table with leather chairs, looking out on to the cars."],
    [3 / 2, "A black car’s windscreen reflecting the lit ceiling panels."],
    [3 / 2, "A private office at night with a timber wall and a wide desk."],
  ]) },

  // Portraits
  { title: "Bridal and Studio", chapter: "portraits", featured: true, description: "Silk, gold, diamonds and warm light: bridal looks and studio portraits.", ...series("bridal-portraits", [
    [3 / 2, "A smiling bride in a purple silk sari and gold jewellery, against blue and yellow doors."],
    [3 / 2, "A bride in a diamond necklace looking up, with white flower garlands behind her."],
    [3 / 2, "A bride in a strapless ivory gown with her eyes lowered."],
    [2 / 3, "A bride in purple silk looking down, white flowers around her bun."],
    [3 / 2, "A bride in profile, light catching the pink flowers pinned in her hair."],
    [3 / 2, "A woman in black with long dark hair, looking away beside a wall of flowers."],
  ]) },
  { title: "Hard Light", chapter: "portraits", featured: true, description: "Portraits in strong sunlight, shaped by white walls, leaves and long shadows.", ...series("hard-light", [
    [3 / 2, "A bearded man half in shade, looking past sunlit leaves."],
    [3 / 2, "A bearded man in a floral shirt against a white wall crossed by a shadow."],
    [3 / 2, "A close view of a woman’s eyes in warm side light."],
    [3 / 2, "A man and a woman laughing, framed by a car window."],
    [3 / 2, "A man in profile in low light, beside a red and white wall."],
    [3 / 2, "A man leaning on a white wall beside a tall brown door, with sunlight cutting across it."],
  ]) },
  { title: "Gym, Low Light", chapter: "portraits", description: "A gym session lit in amber and violet, built from shadow, sweat and effort.", ...series("gym-low-light", [
    [3 / 2, "A man straining through a dumbbell curl in amber light."],
    [3 / 2, "A man looking past his raised shoulder, half his face in shadow."],
    [3 / 2, "A man flexing with his back to the camera, amber light on one side and violet on the other."],
    [3 / 2, "A man gripping the handles of a machine, looking straight ahead."],
    [3 / 2, "A flexed arm from behind, lit warm against a dark room."],
  ]) },
  { title: "Street Portraits", chapter: "portraits", description: "Unposed moments from everyday streets and the seafront.", ...series("street-portraits", [
    [3 / 2, "A man selling pink candyfloss in a park, one hand to his ear."],
    [1, "A man in a red shirt with one hand behind his head."],
    [1, "A woman in a red and gold sari with flowers in her hair, looking down at a small fan."],
    [1, "A man in a blue shirt looking in through a car window."],
    [4 / 3, "A man with a camera in front of a bright yellow wall and an arched window."],
    [3 / 2, "A couple on a bench facing the sea while someone walks along the shore."],
  ]) },
  { slug: "among-the-leaves", title: "Among the Leaves", chapter: "portraits", ratio: 1012 / 1920, duration: "0:40", description: "A psychologist in a blue dress talks about moving abroad, framed by deep green leaves.", alt: "A woman in a blue headscarf and dress speaking in front of bamboo leaves." },
  { slug: "face-to-camera", title: "Face to Camera", chapter: "portraits", ratio: TALL, duration: "0:31", description: "One face, warm light and a quiet question about the conversation you have with yourself.", alt: "A woman with long dark hair speaking to the camera in warm side light." },
  { slug: "graduation-robe", title: "The Graduation Robe", chapter: "portraits", ratio: WIDE, duration: "0:49", description: "White robes with woven borders, and the tradition behind them.", alt: "A graduate in a white robe and cap standing in a long corridor." },

  // Events & Stage
  { title: "Stage Dance", chapter: "events", featured: true, description: "Folk and classical dance under stage light: red silk, mirror work and ankle bells.", ...series("stage-dance", [
    [3 / 2, "A dancer in a red blouse and gold sari leaning back with her arm outstretched, blue stage light behind her."],
    [3 / 2, "A dancer in red with both arms raised, looking down with a smile."],
    [3 / 2, "Two dancers in green and red veils striking sticks together."],
    [3 / 2, "Three dancers in cream and red saris holding round painted props."],
    [3 / 2, "A dancer from behind with white flowers around her hair."],
    [3 / 2, "Dancers’ feet with rows of ankle bells and red-painted toes."],
  ]) },
  { title: "Live on Stage", chapter: "events", description: "Voices, instruments and dancers in front of a loud screen.", ...series("live-on-stage", [
    [3 / 2, "A singer in a dark red dress, eyes lowered over the microphone."],
    [3 / 2, "Dancers in red lined up so their arms fan out from one body."],
    [3 / 2, "Three dancers with red scarves, wrists bent, in front of a fiery screen."],
    [3 / 2, "A flautist playing beside a wooden lectern."],
    [3 / 2, "Dancers in long red dresses against a screen of falling light."],
  ]) },
  { title: "Onam Night", chapter: "events", description: "King Mahabali, marigold garlands and a circle of dancers: an Onam celebration after dark.", ...series("onam-night", [
    [3 / 2, "A man dressed as King Mahabali in a tall golden crown, speaking into a microphone."],
    [3 / 2, "Two women in red and cream sharing a laugh in the dark."],
    [3 / 2, "A woman in a gold-striped sari laughing."],
    [3 / 2, "Women in cream and gold saris dancing in a circle around a lamp."],
    [3 / 2, "Mahabali in profile with a hand to his ear."],
  ]) },
  { title: "Conferences", chapter: "events", description: "Student conferences from inside the room: raised gavels, handwritten notes and laughter between sessions.", ...series("conferences", [
    [3 / 2, "A delegate laughing with her head thrown back."],
    [3 / 2, "Delegates seated in curved wooden rows beneath portraits and arched windows."],
    [3 / 2, "A delegate in a white cap speaking, a timber gallery behind him."],
    [3 / 2, "A gavel raised in the foreground as a delegate smiles."],
    [3 / 2, "A delegate in a suit speaking, papers in hand."],
    [3 / 2, "A wooden gavel resting on its block."],
    [3 / 2, "A woman in a dark red sari explaining with an open hand."],
    [3 / 2, "A student photographer lifting her camera."],
  ]) },
  { slug: "conference-film", title: "A Conference in Full", chapter: "events", ratio: WIDE, duration: "2:44", description: "A student conference from the first speech to the last gavel, told by the people in the room.", alt: "A young man in a suit holding up a wooden gavel beside a laptop." },
  { slug: "gavels-and-notes", title: "Gavels and Notes", chapter: "events", ratio: WIDE, duration: "1:11", description: "Speeches, raised hands and passed notes across a day of student debate.", alt: "Two students at a desk in front of a board of country names." },
  { slug: "last-day", title: "The Last Day", chapter: "events", ratio: 3840 / 2140, duration: "0:58", description: "Looking back on a conference as it closes: debate, dancing and goodbyes.", alt: "Four men in white dancing together on a stage." },
  { slug: "debate-camp", title: "Debate Camp", chapter: "events", ratio: TALL, duration: "0:44", description: "Learning to debate around one long table.", alt: "Students with name cards around a long wooden table." },

  // Short Films
  { slug: "the-new-team", title: "The New Team", chapter: "films", ratio: WIDE, duration: "0:59", featured: true, description: "A moody, widescreen introduction to a new team.", alt: "Sunglasses resting on a car bonnet in red light.", credits: [{ role: "A film by", name: "Edwin and Elvin" }] },
  { slug: "he-is-coming", title: "He Is Coming", chapter: "films", ratio: WIDE, duration: "0:37", description: "A newspaper, a phone call and a wait: a short teaser.", alt: "A bearded man on a sofa listening closely to a phone call." },
  { slug: "we-are-coming", title: "We Are Coming", chapter: "films", ratio: 1080 / 1918, duration: "0:11", description: "Two figures, one set of headlights and a lot of smoke.", alt: "Two figures standing in front of a car with its headlights on, under the words We Are Coming." },
  { slug: "behind-the-camera", title: "Behind the Camera", chapter: "films", ratio: WIDE, duration: "1:09", description: "A short, voiced film about life behind the conference camera, dedicated to fellow photojournalists.", alt: "A photographer raising a camera to his eye." },
  { slug: "racing-team", title: "The Racing Team", chapter: "films", ratio: WIDE, duration: "2:27", description: "Engineering students introduce the car they are building, part by part, in the workshop where they build it.", alt: "Students in pink and blue shirts working at lathes in a workshop." },
  { slug: "are-you-ready", title: "Are You Ready?", chapter: "films", ratio: WIDE, duration: "0:40", description: "A loud, torn-paper teaser for a singing contest.", alt: "A singer in front of a tall, glittering screen." },
  { slug: "two-delegates", title: "Two Delegates", chapter: "films", ratio: WIDE, duration: "0:19", description: "Two delegates, one World Cup argument.", alt: "A woman in a black suit staring straight ahead in front of a red curtain." },
  { slug: "sparks", title: "Sparks", chapter: "films", ratio: 3 / 4, duration: "0:11", description: "Eleven fast seconds inside a welding workshop.", alt: "A man in a green shirt cutting metal in a spray of sparks." },

  // Cars
  { title: "Drawn in Light", chapter: "cars", featured: true, description: "A white SUV light-painted at night with a long exposure.", ...series("light-painted-car", [
    [2880 / 986, "The front of a white SUV at night, with waves of light sweeping out on both sides."],
    [1439 / 986, "A white SUV at night with a ribbon of white light drawn behind it."],
  ]) },
  { title: "Car Show", chapter: "cars", description: "Sports cars and old saloons on red earth, whole and in detail.", ...series("car-show", [
    [3 / 2, "A red sports car with a dark stripe, on red earth."],
    [3 / 2, "A white muscle car on red earth."],
    [2400 / 1560, "A deep blue classic saloon with polished wheels."],
    [3 / 2, "A pale blue classic car, seen past its round headlamp."],
    [1307 / 1800, "A crest on a dark red bonnet."],
    [2 / 3, "A silver cobra on a honeycomb grille."],
  ]) },
  { title: "Vintage, After Rain", chapter: "cars", description: "An old saloon under party lights, still wet with rain.", ...series("vintage-cars", [
    [1957 / 1800, "A black vintage car with stacked headlamps, in black and white."],
    [3 / 4, "The star on an old bonnet, wet with rain under strings of golden lights."],
    [3 / 4, "A thin-rimmed steering wheel in front of a rain-speckled windscreen."],
    [4 / 3, "The dashboard of an old car, with rain on the windscreen."],
  ]) },

  // Nature & Places
  { title: "Morning Fog", chapter: "nature", featured: true, description: "A footbridge, a line of palms and a river that keeps disappearing.", ...series("morning-fog", [
    [3 / 2, "A suspension footbridge crossing a river in thick morning fog."],
    [2 / 3, "Looking straight along a footbridge into white fog."],
    [2 / 3, "A brick path leading to a single tree under a pink sky."],
    [3 / 2, "A bird and its reflection over still, misty water."],
    [3 / 2, "Two people sitting on a low wall between palm trunks, fog behind them."],
    [3 / 2, "A bridge tower and trees floating above ground mist at dawn."],
  ]) },
  { slug: "raft", title: "The Raft", chapter: "nature", ratio: 2560 / 1707, photos: [{ src: "/images/hero/raft.jpg", ratio: 2560 / 1707, alt: "A person paddling a bamboo raft across bright water, framed by dark leaves." }], description: "A person paddles a bamboo raft across bright water, seen through dark leaves.", alt: "A person paddling a bamboo raft across bright water, framed by dark leaves." },
  { title: "By the Sea", chapter: "nature", description: "Fishermen, boats and the last of the light along the Kochi coast.", ...series("by-the-sea", [
    [2400 / 1519, "A woman in silhouette in front of a pink and violet sunset."],
    [3 / 2, "A fisherman throwing a net into the waves at dusk."],
    [1, "A Chinese fishing net in silhouette against a gold and grey sunset."],
    [1, "A passenger boat in silhouette crossing bright evening water."],
    [1, "A pink and violet sky over dark waves, with a ship on the horizon."],
    [3 / 2, "A wave breaking over dark rocks."],
  ]) },
  { title: "Lily Lake", chapter: "nature", description: "A flooded field gone pink.", ...series("lily-lake", [
    [3 / 2, "A single pink water lily lit from behind."],
    [3 / 2, "A bright pink lily beside dark, ridged leaves."],
    [3 / 2, "A brown pond heron walking across the lily pads."],
    [3 / 2, "Hundreds of pink lilies stretching to the trees."],
  ]) },
  { title: "Wings", chapter: "nature", description: "Butterflies, birds and a dragonfly, in the few seconds before they leave.", ...series("wings-and-birds", [
    [3 / 2, "A black butterfly with bright green spots feeding on pink and yellow flowers."],
    [1, "A white-throated kingfisher with bright blue wings on a metal beam."],
    [3 / 2, "A brown butterfly edged with white dots on a yellow flower."],
    [3 / 2, "A black and pale blue butterfly resting on a leaf."],
    [1440 / 1658, "A small green bee-eater on a bare twig against black."],
    [1391 / 1800, "A bulbul with a black crest perched on a dry stem."],
    [3 / 2, "A dragonfly balanced on a cut stem against orange and green."],
  ]) },
  { title: "Flowers", chapter: "nature", description: "From a rain-soaked orchid to a closed lotus bud.", ...series("flowers", [
    [4 / 3, "The yellow and pink throat of an orchid, wet with rain."],
    [1, "A pink and white striped lily, fully open."],
    [2 / 3, "A sunflower against deep shadow."],
    [3 / 2, "A white and green lotus with crowded petals."],
    [3 / 2, "A closed pink lotus bud covered in drops."],
  ]) },
];

// Kept in the order of the chapters, whatever order the list is written in.
export const work = chapters.flatMap((chapter) => list.filter((item) => item.chapter === chapter.id));

/** The twelve pieces the Work page opens on, in this order. */
export const best = ["courtyard-house", "waterside-house", "kitchens-and-wardrobes", "quiet-villa", "bridal-portraits", "hard-light", "showroom-interiors", "stage-dance", "light-painted-car", "morning-fog", "by-the-sea", "the-new-team"].map((slug) => work.find((item) => item.slug === slug)!);
