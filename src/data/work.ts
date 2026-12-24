export const chapters = [
  { id: "homes", label: "Homes & Interiors", intro: "Houses, rooms and the light that moves through them." },
  { id: "showrooms", label: "Showrooms & Brands", intro: "Spaces built to sell something, filmed so you want to walk in." },
  { id: "photography", label: "Photography", intro: "Doors, streets, wings and engines, held still." },
  { id: "people", label: "People & Voices", intro: "One person, one thought, straight to the lens." },
  { id: "films", label: "Teasers & Short Films", intro: "Small stories with a build-up and a payoff." },
  { id: "campus", label: "Campus", intro: "Workshops, races, robes and the noise around them." },
  { id: "mun", label: "Model UN", intro: "Conferences, campaigns and the people behind the placards." },
] as const;
export type ChapterId = typeof chapters[number]["id"];
export const chapterOf = (item: WorkItem) => chapters.find((chapter) => chapter.id === item.chapter)!;

export type Photo = { src: string; alt: string; /** Width divided by height. */ ratio: number };
export type WorkItem = {
  slug: string;
  title: string;
  chapter: ChapterId;
  /** Width divided by height of the picture. */
  ratio: number;
  /** Running time. Leave out for photographs. */
  duration?: string;
  /** Photographs only; the first one is the cover. Videos use the files named after their slug (see mediaFor). */
  photos?: Photo[];
  /** Shown in the short strip on Home. */
  featured?: boolean;
  description: string;
  alt: string;
  credits?: { role: string; name: string }[];
};

/** Every video has four files, all named after its slug. `scripts/make-media.py` creates them from the original. */
export function mediaFor(item: WorkItem) {
  if (item.photos) return { cover: item.photos[0].src, thumb: `/video-thumbs/${item.slug}.webp` };
  return {
    cover: `/video-covers/${item.slug}.jpg`,
    thumb: `/video-thumbs/${item.slug}.webp`,
    preview: `/video-previews/${item.slug}.mp4`,
    video: `/video-web/${item.slug}.mp4`,
  };
}

/** "0:47" for a film, "12 photos" for a series. */
export const lengthOf = (item: WorkItem) => item.duration ?? (item.photos && item.photos.length > 1 ? `${item.photos.length} photos` : undefined);

/** A series made with `scripts/make-photos.py`: public/photos/<slug>/01.jpg, 02.jpg and so on. Once photos were added or taken out, each gives its own file number, because a published number is never reused. */
function series(slug: string, photos: [ratio: number, alt: string, number?: number][]): Pick<WorkItem, "slug" | "ratio" | "alt" | "photos"> {
  return { slug, ratio: photos[0][0], alt: photos[0][1], photos: photos.map(([ratio, alt, number], index) => ({ ratio, alt, src: `/photos/${slug}/${String(number ?? index + 1).padStart(2, "0")}.jpg` })) };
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
  { title: "GoExotic / Showroom Photographs", chapter: "showrooms", featured: true, description: "The GoExotic car showroom from the forecourt to the meeting room, with mirrors and a glowing ceiling in between.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("goexotic-showroom-photographs", [
    [3 / 2, "A white Bentley seen head-on beneath rows of ceiling light.", 2],
    [3 / 2, "Cars lined up under a glowing ceiling, repeated in the showroom mirrors.", 1],
    [3 / 2, "A long timber meeting table with leather chairs, looking out on to the cars.", 7],
    [3 / 2, "A black car’s windscreen reflecting the lit ceiling panels."],
    [3 / 2, "A white Mercedes framed by a dark car and glass doors."],
    [3 / 2, "The showroom front in daylight, with two dark cars under the canopy.", 12],
    [3 / 2, "Three cars parked beneath the GoExotic sign after dark.", 11],
    [3 / 2, "The meeting room from the corner, with a screen on a slatted timber wall."],
    [3 / 2, "A private office at night with a timber wall and a wide desk."],
    [3 / 2, "A dark blue BMW under the lit canopy at night."],
  ]) },
  { slug: "goexotic-unvault-lab-reel", title: "GoExotic / Unvault Lab", chapter: "showrooms", ratio: TALL, duration: "0:23", featured: true, description: "A showroom reel for GoExotic, designed by Unvault.", alt: "A white car in the GoExotic showroom." },
  { slug: "acero-kitchens-wardrobes", title: "Acero / Kitchens & Wardrobes", chapter: "showrooms", ratio: TALL, duration: "1:00", description: "Kitchens, wardrobes and the small details inside them, at the Acero showroom.", alt: "A kitchen with a stone island opening on to greenery." },
  { slug: "goexotic-interior", title: "GoExotic / Interior", chapter: "showrooms", ratio: TALL, duration: "0:30", description: "The meeting rooms and mirrored showroom floor of GoExotic, designed by Unvault.", alt: "A timber meeting table looking out on to a car showroom." },
  { slug: "goexotic-design-challenge-1", title: "GoExotic / Design Challenge 1", chapter: "showrooms", ratio: TALL, duration: "0:26", description: "Unvault explains how a stretch ceiling and mirrors answered the showroom’s low height.", alt: "A designer speaking between two cars in a showroom." },
  { slug: "goexotic-design-challenge-2", title: "GoExotic / Design Challenge 2", chapter: "showrooms", ratio: TALL, duration: "0:53", description: "The second design problem at the GoExotic showroom, told by Unvault.", alt: "A designer standing beside a car, explaining a detail in the ceiling." },
  { slug: "goexotic-teaser", title: "GoExotic / Teaser", chapter: "showrooms", ratio: TALL, duration: "0:05", description: "Five seconds to announce the GoExotic showroom.", alt: "The GoExotic showroom front with cars parked below the sign." },

  // Photography
  { title: "Portraits / Bridal and Studio", chapter: "photography", featured: true, description: "Silk, gold, diamonds and warm light: bridal looks and studio portraits.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("bridal-and-studio-portraits", [
    [3 / 2, "A smiling bride in a purple silk sari and gold jewellery, against blue and yellow doors."],
    [3 / 2, "A bride in a diamond necklace looking up, with white flower garlands behind her."],
    [3 / 2, "A bride in a strapless ivory gown with her eyes lowered.", 5],
    [2 / 3, "A bride in purple silk looking down, white flowers around her bun."],
    [3 / 2, "A bride in profile, light catching the pink flowers pinned in her hair.", 3],
    [3 / 2, "A woman in black with long dark hair, looking away beside a wall of flowers.", 8],
    [3 / 2, "A woman in black with her arm raised over her head and her eyes closed.", 9],
    [2 / 3, "A bride touching her chin, a ring and necklace catching the light.", 7],
  ]) },
  { title: "Dance / On Stage", chapter: "photography", featured: true, description: "Folk and classical dance under stage light: red silk, mirror work, ankle bells and painted hands.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("dance-on-stage", [
    [3 / 2, "A dancer in a red blouse and gold sari leaning back with her arm outstretched, blue stage light behind her."],
    [3 / 2, "A dancer in red with both arms raised, looking down with a smile.", 4],
    [3 / 2, "Two dancers in green and red veils striking sticks together.", 6],
    [3 / 2, "Three dancers in cream and red saris holding round painted props.", 3],
    [3 / 2, "A group of dancers in pale costumes and silver crowns forming a tableau.", 9],
    [3 / 2, "A dancer from behind, red flowers circling her hair, hands raised to her head.", 10],
    [3 / 2, "A dancer from behind with white flowers around her hair.", 12],
    [3 / 2, "Bare feet and a mirror-work skirt beside a painted pot on the stage floor.", 7],
    [3 / 2, "Dancers’ feet with rows of ankle bells and red-painted toes.", 8],
  ]) },
  { title: "Strength / Low Light", chapter: "photography", description: "A gym session lit in amber and violet, built from shadow, sweat and effort.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("strength-low-light", [
    [3 / 2, "A man straining through a dumbbell curl in amber light."],
    [3 / 2, "A man looking past his raised shoulder, half his face in shadow."],
    [3 / 2, "A man flexing with his back to the camera, amber light on one side and violet on the other.", 4],
    [3 / 2, "A man gripping the handles of a machine, looking straight ahead.", 8],
    [3 / 2, "A flexed arm from behind, lit warm against a dark room.", 3],
    [3 / 2, "A man with clasped fists, looking off to one side under a violet ceiling.", 7],
    [3 / 2, "A man in a black vest flexing both arms in dark blue light.", 10],
  ]) },
  { title: "Portraits / Hard Light", chapter: "photography", featured: true, description: "Portraits in strong sunlight, shaped by white walls, leaves and long shadows.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("portraits-in-hard-light", [
    [3 / 2, "A bearded man half in shade, looking past sunlit leaves."],
    [3 / 2, "A bearded man in a floral shirt against a white wall crossed by a shadow."],
    [3 / 2, "A close view of a woman’s eyes in warm side light."],
    [3 / 2, "A man and a woman laughing, framed by a car window.", 6],
    [3 / 2, "A man in profile in low light, beside a red and white wall.", 8],
    [3 / 2, "A man leaning on a white wall beside a tall brown door, with sunlight cutting across it.", 4],
    [3 / 2, "A photographer raising his camera, seen past dark shapes in the foreground."],
  ]) },
  { title: "Fort Kochi / Doors and Walls", chapter: "photography", featured: true, description: "Old doors, painted walls and tiled roofs along the streets of Fort Kochi.", credits: [{ role: "Camera", name: "Nikon" }], ...series("fort-kochi-doors-and-walls", [
    [1, "Two painted birds on a worn yellow wall, either side of an old wooden door."],
    [1, "Three blue doors under faded yellow arches.", 3],
    [3 / 2, "A red wall with a small white door and a dark green window.", 14],
    [1, "Pink bougainvillea climbing past a clock on a cream building.", 8],
    [1, "A slate-blue double door in a white wall, with green leaves beside it.", 4],
    [1, "A dark timber gate beside an arched window in an ochre wall.", 2],
    [1, "Two painted figures running across a pale wall beside a wooden door.", 10],
    [1, "A paved lane between old shops, leading to a clock tower.", 16],
    [1, "A green gate with a small arched opening on to a garden.", 11],
  ]) },
  { title: "Fortuner / Drawn in Light", chapter: "photography", featured: true, description: "A 2011 Toyota Fortuner, light-painted at night with a long exposure.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("fortuner-drawn-in-light", [
    [1439 / 986, "A white Toyota Fortuner at night with a ribbon of white light drawn behind it.", 3],
    [2880 / 986, "The front of a white Fortuner, with waves of light sweeping out on both sides.", 4],
  ]) },
  { title: "Car Show / Red Earth", chapter: "photography", description: "Porsches, a Shelby and a few old saloons on red earth, whole and in detail.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("car-show-details", [
    [3 / 2, "A red Porsche with a dark stripe, on red earth.", 16],
    [3 / 2, "A white Shelby Mustang on red earth.", 17],
    [2400 / 1560, "A deep blue classic saloon with polished wheels.", 18],
    [3 / 2, "A pale blue classic car, seen past its round headlamp.", 14],
    [3 / 2, "The GT4 badge beside the air intake of a red Porsche.", 1],
    [1307 / 1800, "The Porsche crest on a dark red bonnet.", 10],
    [2 / 3, "A silver cobra on a honeycomb grille.", 5],
  ]) },
  { title: "From a Distance / Street Portraits", chapter: "photography", description: "Long-distance portraits from everyday streets, and the small businesses that fill them.", credits: [{ role: "Camera", name: "Nikon D5600 and phone" }], ...series("street-from-a-distance", [
    [1, "A man in a red shirt with one hand behind his head.", 6],
    [1, "A woman in a red and gold sari with flowers in her hair, looking down at a small fan."],
    [1, "A man in a blue shirt looking in through a car window.", 1],
    [1, "A man in a white shirt eating from a plate, standing up.", 7],
    [1, "A man with a bicycle at the side of a green road.", 8],
    [3 / 2, "A drinks seller working behind coloured bottles.", 14],
    [3 / 2, "A man selling pink candyfloss in a park, one hand to his ear.", 12],
    [3 / 2, "Two auto drivers sharing a newspaper.", 18],
    [3 / 2, "A small child in a striped hat walking between two adults, from behind.", 13],
    [3 / 2, "Two stallholders among shirts and shoes."],
  ]) },
  { title: "Onam / An Evening with Mahabali", chapter: "photography", description: "King Mahabali under his palm-leaf umbrella, marigold garlands and a circle of dancers: an Onam celebration after dark.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("onam-evening", [
    [3 / 2, "A man dressed as King Mahabali in a tall golden crown, speaking into a microphone."],
    [3 / 2, "A guest feeding a sweet to Mahabali.", 8],
    [3 / 2, "Two women in red and cream sharing a laugh in the dark.", 6],
    [3 / 2, "A woman in a gold-striped sari laughing.", 7],
    [3 / 2, "Dancers with their arms raised, white flowers in their hair."],
    [3 / 2, "Women in cream and gold saris dancing in a circle around a lamp.", 4],
    [3 / 2, "Mahabali in profile with a hand to his ear.", 3],
  ]) },
  { title: "Kerala Innovation Festival / 2025", chapter: "photography", description: "Two days at the Kerala Startup Mission in Kochi: panels, a packed hall and a robot in the lobby.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("kerala-innovation-festival-2025", [
    [3 / 2, "A full auditorium watching a panel about cinema on a lit stage."],
    [3 / 2, "A speaker at the podium in front of a bright blue screen."],
    [3 / 2, "Four people on stage holding up a framed cartoon poster.", 4],
    [3 / 2, "A white humanoid robot standing in a lobby among visitors.", 3],
    [3 / 2, "A panel discussion seen from behind the audience.", 7],
    [3 / 2, "A speaker alone in the spotlight on a wide stage."],
  ]) },
  { title: "Fort Kochi / People", chapter: "photography", description: "What makes a place great is the people there. Unposed moments from the beach and the streets.", ...series("fort-kochi-people", [
    [4 / 3, "A man with a camera in front of a bright yellow wall and an arched window.", 8],
    [3 / 2, "A couple on a bench facing the sea while someone walks along the shore.", 1],
    [4 / 5, "A photographer resting on a green bench in front of a mural."],
    [3 / 2, "Three silhouettes walking at the edge of the waves."],
    [3 / 2, "A man sitting cross-legged by the water, with a dog asleep beside him.", 11],
    [4 / 5, "Two people sharing one bicycle, seen from behind, on a street of small shops.", 2],
    [3 / 2, "A man in a feathered hat smiling as he passes an orange wall.", 10],
    [3 / 2, "A man in silhouette at a window, with old shutters outside.", 14],
  ]) },
  { title: "Fog / Before Sunrise", chapter: "photography", featured: true, description: "A footbridge, a line of palms and a river that keeps disappearing.", credits: [{ role: "Camera", name: "Nikon D5600 and phone" }], ...series("fog-before-sunrise", [
    [3 / 2, "A suspension footbridge crossing a river in thick morning fog."],
    [2 / 3, "Looking straight along a footbridge into white fog.", 3],
    [2 / 3, "A brick path leading to a single tree under a pink sky.", 4],
    [3 / 2, "A bird and its reflection over still, misty water.", 2],
    [3 / 2, "Two people sitting on a low wall between palm trunks, fog behind them.", 6],
    [3 / 2, "A bridge tower and trees floating above ground mist at dawn.", 5],
    [2 / 3, "Palm trees fading into fog along a path."],
    [3 / 4, "A shelter roof above a misty field at first light.", 10],
  ]) },
  { title: "Fort Kochi / Evening Light", chapter: "photography", description: "Different shades, same peace. One shoreline as the sky goes from gold to violet.", ...series("fort-kochi-evening-light", [
    [1, "A Chinese fishing net in silhouette against a gold and grey sunset."],
    [1, "A passenger boat in silhouette crossing bright evening water."],
    [1, "A pink and violet sky over dark waves, with a ship on the horizon."],
    [1, "Birds scattered across a pale pink sky."],
  ]) },
  { title: "Vintage / Chrome and Rain", chapter: "photography", description: "An old Mercedes under party lights after rain, and an Austin that has kept its shine.", credits: [{ role: "Camera", name: "Nikon D5600 and phone" }], ...series("vintage-chrome-and-rain", [
    [3 / 4, "The star on an old Mercedes bonnet, wet with rain under strings of golden lights."],
    [1957 / 1800, "A black Mercedes with stacked headlamps, in black and white.", 10],
    [3 / 4, "A thin-rimmed steering wheel in front of a rain-speckled windscreen.", 5],
    [4 / 3, "The dashboard of an old Mercedes, with rain on the windscreen.", 3],
    [1617 / 1800, "The front of an old Mercedes covered in raindrops, in black and white.", 2],
    [2 / 3, "The Austin name in script across a dark grille.", 7],
  ]) },
  { title: "Mostra d’Auto / Car Show", chapter: "photography", description: "Paint, metal and red carpet at Mostra d’Auto, an MEC car show.", credits: [{ role: "Camera", name: "OnePlus phone" }], ...series("mostra-d-auto", [
    [1, "A deep red BMW reflecting the drapes above it."],
    [1, "The front of a bright yellow BMW.", 5],
    [1, "An orange multi-spoke wheel on a dark car."],
    [1, "The yellow headlamp and white wheel of a classic yellow car."],
  ]) },
  { title: "Yamaha RX100 / Ride and Rider", chapter: "photography", description: "A well-kept two-stroke, its rider and a garden in full sun.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("yamaha-rx100", [
    [3 / 2, "A man sitting on a black Yamaha in a green garden.", 2],
    [3 / 2, "A bearded rider in sunglasses, reflected in the mirror he is holding.", 1],
    [3 / 2, "The RX100 badge on a glossy black side panel."],
    [3 / 2, "The handlebars and dials of a Yamaha RX100.", 5],
  ]) },
  { title: "Kochi-Muziris Biennale / Looking at Looking", chapter: "photography", description: "Visitors, walls and works at the Kochi-Muziris Biennale. The artworks belong to their artists.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("kochi-biennale", [
    [3 / 2, "A visitor leaning in to a framed painting on a deep blue wall."],
    [3 / 2, "Visitors looking at tools and cloth hung on a brick wall.", 6],
    [3 / 2, "A man in a white shirt studying a dark mural through a gap.", 2],
  ]) },
  { title: "Bangalore / Streets", chapter: "photography", description: "Skateboards, flower sellers, festival costumes and an ivy-covered palace, around Bangalore.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("bangalore-streets", [
    [2 / 3, "A flower seller holding a bunch of purple, red and white flowers.", 4],
    [4 / 3, "The ivy-covered front of Bangalore Palace.", 14],
    [2 / 3, "A performer in a painted green mask and a tall golden headdress.", 10],
    [3 / 2, "An old twin-lens camera on its leather case, surrounded by film cameras.", 6],
    [2 / 3, "A skateboarder popping a board up while a friend watches.", 2],
    [2 / 3, "Performers in beaded red costumes and heavy jewellery.", 11],
  ]) },
  { title: "Cherai / The Net", chapter: "photography", description: "A fisherman casts his net at dusk, and the hours before it on Cherai beach.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("cherai-beach", [
    [3 / 2, "A fisherman throwing a net into the waves at dusk."],
    [2400 / 1519, "A woman in silhouette in front of a pink and violet sunset.", 9],
    [3 / 2, "Blue and orange cloud over the last of the light.", 12],
    [3 / 2, "A person under a blue umbrella facing a bright sea.", 5],
    [3 / 2, "A wave breaking over dark rocks.", 4],
    [3 / 2, "A fisherman gathering his net at the edge of the sea.", 3],
  ]) },
  { title: "Snow Line / Mountains", chapter: "photography", description: "Snow on the ridges, cloud on the snow, and one very well-dressed goat.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("snow-line", [
    [3 / 2, "A snow-covered peak above dark forest."],
    [3 / 2, "A jagged, snow-dusted ridge under heavy cloud."],
    [4 / 3, "Conifers half hidden by falling snow.", 11],
    [3 / 2, "A bare tree in front of a wide snowy mountain."],
    [4 / 3, "Yellow wooden boats on a wide grey lake under low cloud.", 12],
    [2 / 3, "A long-haired white goat wearing sunglasses and pink pom-poms.", 9],
  ]) },
  { slug: "raft-black-and-white", title: "Raft / Black and White", chapter: "photography", ratio: 2560 / 1707, photos: [{ src: "/images/hero/raft.jpg", ratio: 2560 / 1707, alt: "A person paddling a bamboo raft across bright water, framed by dark leaves." }], description: "A person paddles a bamboo raft across bright water, seen through dark leaves.", credits: [{ role: "Camera", name: "Nothing Phone (3a) Pro" }], alt: "A person paddling a bamboo raft across bright water, framed by dark leaves." },
  { title: "Water Lilies / In Bloom", chapter: "photography", description: "A flooded field gone pink, crossed slowly by boat.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("water-lilies", [
    [3 / 2, "A single pink water lily lit from behind."],
    [3 / 2, "A bright pink lily beside dark, ridged leaves.", 5],
    [3 / 2, "A pink lily and a small white flower over dark water.", 6],
    [3 / 2, "A brown pond heron walking across the lily pads.", 3],
    [3 / 2, "Hundreds of pink lilies stretching to the trees.", 9],
    [3 / 2, "A boatman poling visitors across a wide field of water.", 4],
    [3 / 2, "A long boat passing behind a field of pink flowers."],
  ]) },
  { title: "Wings / Butterflies and Dragonflies", chapter: "photography", description: "Small wings, close up, in the few seconds before they leave.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("wings", [
    [3 / 2, "A black butterfly with bright green spots feeding on pink and yellow flowers."],
    [3 / 2, "A brown butterfly edged with white dots on a yellow flower."],
    [3 / 2, "A black and pale blue butterfly resting on a leaf."],
    [3 / 2, "An orange butterfly with open wings against a dark background.", 6],
    [3 / 2, "An orange butterfly on a small white flower.", 4],
    [3 / 2, "A dragonfly balanced on a cut stem against orange and green.", 11],
    [3 / 2, "A striped dragonfly in close profile.", 12],
    [3 / 2, "A yellow dragonfly on a curled dark stem.", 14],
  ]) },
  { title: "Birds / Wait for It", chapter: "photography", description: "Birds in gardens, on wires and over the water at Kadamakudy.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("birds", [
    [1, "A white-throated kingfisher with bright blue wings on a metal beam.", 10],
    [1, "A kingfisher looking down from a beam, green leaves behind it.", 11],
    [3 / 2, "Cormorants on a flowering branch against a blue sky.", 4],
    [1391 / 1800, "A bulbul with a black crest perched on a dry stem.", 13],
    [1440 / 1658, "A small green bee-eater on a bare twig against black.", 14],
    [3 / 2, "A black and white bird with its tail raised, on an old wall.", 5],
    [3 / 2, "A peafowl standing on a mossy wall.", 3],
  ]) },
  { title: "Under Glass / Aquarium", chapter: "photography", description: "Fish, bubbles and coloured light, seen through a few centimetres of glass.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("under-glass", [
    [3 / 2, "A black marbled angelfish with its fins spread, in blue water."],
    [3 / 2, "A fish in silhouette against glowing red water."],
    [3 / 2, "A pale golden angelfish drifting towards the glass."],
    [3 / 2, "A black and white angelfish, with a second one blurred behind it.", 11],
    [3 / 2, "A dark fish marked with bright red spots."],
    [3 / 2, "Two columns of bubbles rising through deep blue water.", 10],
    [2400 / 1714, "Bubbles streaming off a round air stone in purple light.", 9],
    [2400 / 1689, "A long-whiskered catfish in violet light.", 4],
  ]) },
  { title: "Drawn in the Dark / Light Painting", chapter: "photography", description: "Long exposures of moving light, drawn in the air at night.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("drawn-in-the-dark", [
    [3 / 2, "An orange burst of light inside a glowing ring."],
    [3 / 2, "A bright blue ring of light around a dim figure.", 4],
    [3 / 2, "A heart drawn in orange light.", 8],
    [3 / 2, "A ring of sparks around a man standing in the dark.", 10],
    [3 / 2, "A figure of eight drawn with a sparkler.", 9],
    [3 / 2, "Bands of pink, blue and rainbow light running across black.", 2],
  ]) },
  { title: "Ink and Water", chapter: "photography", description: "Red ink falling through a glass of water, lit in pink and violet.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("ink-and-water", [
    [2 / 3, "Red ink twisting through a glass of water in violet light."],
    [2 / 3, "Threads of red ink sinking to the bottom of a glass."],
    [2 / 3, "The first faint strands of ink in clear water."],
  ]) },
  { title: "Hidden in Plain Sight / Macro", chapter: "photography", description: "Small lives and small weather, close enough to notice.", ...series("hidden-in-plain-sight", [
    [16 / 9, "A slender insect lit from behind as it feeds on a dark, wet surface.", 2],
    [3 / 4, "A drop of water on the tip of a twig, holding an upside-down garden.", 4],
    [3 / 2, "A crown of water thrown up by one drop of rain.", 7],
    [3 / 2, "A turtle stretching its neck across a stone floor.", 6],
  ]) },
  { title: "Nature’s Finest / Flowers", chapter: "photography", description: "A few of nature’s finest, from a striped lily to a rain-soaked orchid.", credits: [{ role: "Camera", name: "Nikon D5600 and phone" }], ...series("natures-finest", [
    [1, "A pink and white striped lily, fully open."],
    [4 / 3, "The yellow and pink throat of an orchid, wet with rain.", 10],
    [2 / 3, "A sunflower against deep shadow.", 12],
    [3 / 2, "A closed pink lotus bud covered in drops.", 7],
    [3 / 2, "A white and green lotus with crowded petals.", 9],
    [3 / 2, "A round head of bright pink flowers.", 11],
    [1, "A deep pink rose in full bloom.", 4],
    [3 / 2, "A red rose among dark leaves.", 13],
    [1, "A small dark bee inside an orange flower.", 2],
    [1, "A desert rose with pink-edged petals.", 5],
  ]) },
  { title: "Pink Season / Bangalore", chapter: "photography", description: "Trees in full pink bloom against a Bangalore sky.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("pink-season", [
    [3 / 2, "A cluster of pink blossom on a dark branch."],
    [3 / 2, "Trumpet-shaped flowers catching low sunlight.", 7],
    [3 / 2, "Pale pink flowers hanging from a branch.", 5],
    [3 / 2, "One pink cluster held up on a thin branch."],
  ]) },
  { title: "St. Chavara / Silhouette", chapter: "photography", description: "The statue of St. Chavara at Rajagiri, with the evening sun in its hands.", ...series("st-chavara-silhouette", [
    [1151 / 1440, "A statue in silhouette, its hands around the evening sun."],
  ]) },

  // People & Voices
  { slug: "uplivo-portrait-reel", title: "Uplivo / Portrait Reel 1", chapter: "people", ratio: TALL, duration: "0:42", description: "A close, conversational reel made for Uplivo.", alt: "A woman with long dark hair speaking to the camera against a red wall." },
  { slug: "uplivo-portrait-reel-2", title: "Uplivo / Portrait Reel 2", chapter: "people", ratio: 1012 / 1920, duration: "0:59", description: "A spoken reel for Uplivo, filmed against deep green leaves.", alt: "A woman in a blue headscarf seated in front of dense green leaves." },

  // Teasers & Short Films
  { slug: "ymi-office-bearers", title: "YMI 2026–27 / New Office Bearers", chapter: "films", ratio: WIDE, duration: "1:00", description: "A moody, widescreen introduction to YMI’s new office bearers.", alt: "Sunglasses resting on a car bonnet in red light.", credits: [{ role: "A film by", name: "Edwin and Elvin" }] },
  { slug: "ymi-2026-27-we-are-coming", title: "YMI 2026–27 / We Are Coming", chapter: "films", ratio: 1080 / 1918, duration: "0:21", description: "Silhouettes, smoke and one set of headlights: a teaser for YMI 2026–27.", alt: "Silhouettes standing in front of car headlights at night." },
  { slug: "ymi-he-is-coming", title: "YMI 2026–27 / He Is Coming", chapter: "films", ratio: WIDE, duration: "0:37", description: "A newspaper, a phone call and a wait: a teaser for YMI 2026–27.", alt: "A bearded man on a sofa listening closely to a phone call." },

  // Campus
  { title: "Voice Hunt 2026 / On Stage", chapter: "campus", featured: true, description: "A college singing contest from the first round to the grand finale: voices, dancers and a loud blue screen.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("voice-hunt-2026", [
    [3 / 2, "A singer in yellow and red lit against a blue Voice Hunt screen."],
    [3 / 2, "A singer in a dark red dress, eyes lowered over the microphone.", 15],
    [3 / 2, "A singer and two dancers sharing a joke mid-song.", 11],
    [3 / 2, "Three performers in white shirts singing close together.", 3],
    [3 / 2, "Dancers holding a pose around a singer in white.", 13],
    [3 / 2, "Two performers in black shirts and orange mundus celebrating.", 8],
    [3 / 2, "A group in satin shirts laughing around one microphone.", 5],
    [3 / 2, "A singer leaning into the microphone, seen past a blurred foreground.", 9],
    [3 / 2, "A singer in green with dancers either side of her.", 14],
  ]) },
  { title: "Prarambh ’25 / Stage", chapter: "campus", description: "Music, dance and a full hall at Prarambh ’25, Rajagiri School of Engineering & Technology.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("prarambh-25", [
    [3 / 2, "Dancers in red lined up so their arms fan out from one body."],
    [3 / 2, "Three dancers with red scarves, wrists bent, in front of a fiery screen.", 3],
    [3 / 2, "A guitarist and singers in front of the Prarambh ’25 screen.", 4],
    [3 / 2, "A flautist playing beside a wooden lectern.", 6],
    [3 / 2, "Dancers in long red dresses against a screen of falling light.", 2],
    [3 / 2, "A line of dancers reaching up in front of a forest scene.", 10],
  ]) },
  { slug: "rset-samavarthana-graduation-robe-promo", title: "RSET Samavarthana / Graduation Robe", chapter: "campus", ratio: WIDE, duration: "0:54", description: "A promotional video for the RSET Samavarthana graduation robe.", alt: "A graduate walking through a bright campus hall." },
  { slug: "weldverse-26", title: "Weldverse ’26", chapter: "campus", ratio: 3 / 4, duration: "0:15", description: "Sparks, masks and steel from the Weldverse ’26 workshop at RSET.", alt: "A person grinding metal in a workshop, throwing a line of sparks." },
  { slug: "strategia-26", title: "Strategia / Gensys ’26", chapter: "campus", ratio: TALL, duration: "0:25", description: "Teams at work during Strategia, a Gensys ’26 competition at RSET.", alt: "Students leaning together over a desk in a computer lab." },
  { slug: "fkdc-workshop-blessing", title: "FKDC / Workshop Blessing", chapter: "campus", ratio: TALL, duration: "0:35", description: "The inaugural blessing at the FKDC workshop, and the work on the frame around it.", alt: "An angle grinder throwing bright orange sparks in a workshop." },
  { slug: "overdrive-racing-team-film", title: "Overdrive Racing / Team Film", chapter: "campus", ratio: WIDE, duration: "2:36", description: "Meet Team Overdrive Racing: the people, the vehicle and the machine shop at RSET.", alt: "Students working at a row of green lathes in a machine shop." },
  { slug: "voicehunt-26-teaser", title: "VoiceHunt ’26 / Teaser", chapter: "campus", ratio: WIDE, duration: "0:40", description: "A loud, torn-paper teaser for VoiceHunt at RSET.", alt: "A singer on stage in front of a huge red and turquoise projection." },

  // Model UN
  { title: "GLCE MUN / 2026", chapter: "mun", featured: true, description: "The first GLCE MUN, held in panelled halls with arched windows.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("glce-mun-2026", [
    [3 / 2, "Delegates seated in curved wooden rows beneath portraits and arched windows."],
    [3 / 2, "A delegate in a white cap speaking, a timber gallery behind him."],
    [3 / 2, "A gavel raised in the foreground as a delegate smiles."],
    [3 / 2, "Three people working over one laptop at the front bench.", 6],
    [3 / 2, "Placards raised as a delegate in white stands to speak.", 4],
    [3 / 2, "The United Kingdom placard held up in a crowded hall.", 7],
    [3 / 2, "The dais from behind, looking out over a full conference hall.", 8],
    [3 / 2, "A member of the dais listening to a speaker across the hall.", 5],
  ]) },
  { title: "Assisi MUN / 2024", chapter: "mun", description: "Gavels, handwritten notes and laughter between sessions at Assisi MUN 2024.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("assisi-mun-2024", [
    [3 / 2, "A delegate laughing with her head thrown back.", 2],
    [3 / 2, "A delegate speaking in front of the UNGA banner.", 11],
    [3 / 2, "A delegate in a patterned shirt speaking with open hands.", 10],
    [3 / 2, "A delegate in a sari speaking with a placard in hand."],
    [3 / 2, "A wooden gavel resting on its block.", 1],
    [3 / 2, "A delegate writing behind the Saudi placard.", 5],
    [3 / 2, "A chair raising the gavel with a grin.", 3],
    [3 / 2, "A student photographer lifting her camera."],
  ]) },
  { title: "SSET MUN / Photographs", chapter: "mun", featured: true, description: "Placards, points of order and handwritten notes: a Model UN conference from inside the committee rooms.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("ssetmun-photographs", [
    [3 / 2, "A delegate in a suit speaking, papers in hand."],
    [3 / 2, "Delegates raising their country placards."],
    [3 / 2, "A delegate behind the Spain placard.", 5],
    [3 / 2, "A delegate in a red jacket making a point to the dais."],
    [3 / 2, "The Denmark delegate writing at a desk.", 10],
    [3 / 2, "Three delegates in discussion."],
    [3 / 2, "A delegate in a white headscarf writing notes.", 3],
    [3 / 2, "Delegates in a lively discussion."],
  ]) },
  { title: "AMUN / 2025", chapter: "mun", description: "Green banners, raised voices and raised placards at the 2025 Assisi MUN.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("amun-2025", [
    [3 / 2, "A delegate hiding behind the United States of America placard."],
    [3 / 2, "A man in a white shirt laughing in front of a green UNHRC banner."],
    [3 / 2, "A delegate with both arms thrown up, mid-speech."],
    [3 / 2, "A woman in a dark red sari explaining with an open hand."],
    [3 / 2, "Two members of the dais at the desk of the India-Pakistan special summit."],
  ]) },
  { title: "IDEA MUN / 2026", chapter: "mun", description: "Two days of IDEA MUN: placards, heated corners and one pair of very useful sunglasses.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("idea-mun-2026", [
    [3 / 2, "A delegate in a brown jacket pointing across the room.", 5],
    [3 / 2, "A delegate in painted sunglasses with both arms in the air.", 10],
    [3 / 2, "Delegates arguing in a tight group, a Denmark placard between them.", 4],
    [3 / 2, "The Al Jazeera press desk, with a notebook and painted sunglasses.", 7],
    [3 / 2, "White sunglasses with IDEA MUN written on the lenses.", 2],
    [3 / 2, "A delegate raising the Liberia placard.", 11],
  ]) },
  { slug: "mun-photojournalists", title: "For the MUN Photojournalists", chapter: "mun", ratio: WIDE, duration: "1:15", description: "A short, voiced film about life behind the conference camera, dedicated to fellow MUN photojournalists.", alt: "A photographer raising a camera to his eye." },
  { slug: "munic-2026-venue-tour", title: "MUNIC 2026 / Venue Tour", chapter: "mun", ratio: TALL, duration: "1:03", description: "A quick tour of the committees and rooms of MUNIC 2026.", alt: "A presenter in front of an escalator under the words MUNIC 2026." },
  { slug: "munic-2025", title: "MUNIC 2025 / Conference Film", chapter: "mun", ratio: WIDE, duration: "3:11", description: "The full story of the MUNsters International Conference 2025, from first speech to final gavel.", alt: "A speaker addressing a panel at a conference." },
  { slug: "munic-2026-lift-promo", title: "MUNIC 2026 / The Lift", chapter: "mun", ratio: 1920 / 1070, duration: "0:15", description: "A lift, a question about registering, and the wrong answer. A promo for MUNIC 2026.", alt: "Two people standing side by side in a steel lift." },
  { slug: "munic-2026-stay-tuned", title: "MUNIC 2026 / Stay Tuned", chapter: "mun", ratio: TALL, duration: "0:12", description: "Twelve seconds to announce the date and the venue.", alt: "A MUNIC 2026 conference sign held up in a hallway." },
  { slug: "assisi-mun-2025", title: "Assisi MUN 2025 / Official Film", chapter: "mun", ratio: WIDE, duration: "1:20", description: "Speeches, notes and gavels at Assisi MUN 2025.", alt: "A wooden gavel on a desk in a full classroom." },
  { slug: "assisi-mun-closing", title: "Assisi MUN 2026 / Closing Film", chapter: "mun", ratio: 3840 / 2140, duration: "1:09", description: "Looking back on Assisi MUN 2026 at its closing.", alt: "Organisers on stage beside an Assisi MUN banner." },
  { slug: "sket-mun-camp-2026", title: "SKET MUN Camp 2026", chapter: "mun", ratio: TALL, duration: "0:44", description: "Learning to debate around one long table at the SKET MUN Camp.", alt: "Students with country placards around a long conference table." },
  { slug: "model-un-france-argentina", title: "Model UN / France v Argentina", chapter: "mun", ratio: WIDE, duration: "0:19", description: "Two delegates, one World Cup argument.", alt: "Two delegates holding France and Argentina placards in front of a red curtain." },
];
