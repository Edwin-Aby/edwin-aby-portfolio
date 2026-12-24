export const chapters = [
  { id: "photography", label: "Photography", intro: "Doors, streets, wings and engines, held still." },
  { id: "homes", label: "Homes & Interiors", intro: "Houses, rooms and the light that moves through them." },
  { id: "showrooms", label: "Showrooms & Brands", intro: "Spaces built to sell something, filmed so you want to walk in." },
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

/** A series made with `scripts/make-photos.py`: public/photos/<slug>/01.jpg, 02.jpg and so on. */
function series(slug: string, photos: [ratio: number, alt: string][]): Pick<WorkItem, "slug" | "ratio" | "alt" | "photos"> {
  return { slug, ratio: photos[0][0], alt: photos[0][1], photos: photos.map(([ratio, alt], index) => ({ ratio, alt, src: `/photos/${slug}/${String(index + 1).padStart(2, "0")}.jpg` })) };
}

const TALL = 9 / 16;
const WIDE = 16 / 9;

// Titles and descriptions state only what the films themselves show. Order here is the order on the Work page.
export const work: WorkItem[] = [
  // Photography
  { title: "Dance / On Stage", chapter: "photography", featured: true, description: "Folk and classical dance under stage light: red silk, mirror work, ankle bells and painted hands.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("dance-on-stage", [
    [3 / 2, "A dancer in a red blouse and gold sari leaning back with her arm outstretched, blue stage light behind her."],
    [3 / 2, "A dancer in a jewelled crown, her red-tipped fingers framing her face."],
    [3 / 2, "Three dancers in cream and red saris holding round painted props."],
    [3 / 2, "A dancer in red with both arms raised, looking down with a smile."],
    [3 / 2, "A dancer in a pale costume looking over her shoulder in violet light."],
    [3 / 2, "Two dancers in green and red veils striking sticks together."],
    [3 / 2, "Bare feet and a mirror-work skirt beside a painted pot on the stage floor."],
    [3 / 2, "Dancers’ feet with rows of ankle bells and red-painted toes."],
    [3 / 2, "A group of dancers in pale costumes and silver crowns forming a tableau."],
    [3 / 2, "A dancer from behind, red flowers circling her hair, hands raised to her head."],
    [3 / 2, "Hands resting on a pot painted in gold, red and blue."],
    [3 / 2, "A dancer from behind with white flowers around her hair."],
  ]) },
  { title: "Portraits / Hard Light", chapter: "photography", featured: true, description: "Portraits in strong sunlight, shaped by white walls, leaves and long shadows.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("portraits-in-hard-light", [
    [3 / 2, "A bearded man half in shade, looking past sunlit leaves."],
    [3 / 2, "A bearded man in a floral shirt against a white wall crossed by a shadow."],
    [3 / 2, "A close view of a woman’s eyes in warm side light."],
    [3 / 2, "A man leaning on a white wall beside a tall brown door, with sunlight cutting across it."],
    [3 / 2, "A man in a floral shirt between blocks of light and shadow."],
    [3 / 2, "A man and a woman laughing, framed by a car window."],
    [3 / 2, "A photographer raising his camera, seen past dark shapes in the foreground."],
    [3 / 2, "A man in profile in low light, beside a red and white wall."],
    [3 / 2, "A man leaning on a tree trunk, taking a photograph among banana leaves."],
    [3 / 2, "A man reflected in a window over a wall of painted Malayalam letters."],
  ]) },
  { title: "Watches / In the Grass", chapter: "photography", featured: true, description: "Wristwatches in dry grass and low sun, close enough to read the dials.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("watches-in-grass", [
    [3 / 2, "A Seiko chronograph lying in dry grass in low sun."],
    [3 / 2, "The dark blue dial and gold hands of a Seiko chronograph."],
    [3 / 2, "Roman numerals on a rose gold Michael Kors watch."],
    [3 / 2, "A Helix watch with a tan leather strap in dry grass."],
    [3 / 2, "A rose gold watch and a black and gold chronograph side by side."],
    [3 / 2, "The date window and crown of a black watch, close up."],
    [3 / 2, "Fine rings on the sub-dials of a rose gold watch."],
    [3 / 2, "The crown and bezel of a chronograph against dry leaves."],
  ]) },
  { title: "YMI / Installation Ceremony", chapter: "photography", description: "The 2025-26 installation ceremony of the Young Minds International Smart City Club, Kakkanad: the lamp, the speeches and the handover.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("ymi-installation-2025", [
    [3 / 2, "Guests lighting a tall brass lamp together."],
    [3 / 2, "A speaker at a podium beside a large lit screen."],
    [3 / 2, "A woman in a black jacket smiling as she speaks at the podium."],
    [3 / 2, "A man in a blue shirt speaking at the podium."],
    [3 / 2, "A collar of office being placed on a new office bearer as others applaud."],
    [3 / 2, "A pin being fixed to a smiling man’s shirt."],
    [3 / 2, "Five office bearers seated at the head table."],
    [3 / 2, "Guests standing among round tables in a banquet hall."],
  ]) },
  { title: "Match Day / Football", chapter: "photography", description: "A football match in bright sun, from tackles and saves to the water break.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("match-day-football", [
    [3 / 2, "A player in a red shirt riding a sliding tackle."],
    [3 / 2, "Two pairs of boots either side of a football on bright turf."],
    [3 / 2, "A player in red turning with the ball as an opponent closes in."],
    [3 / 2, "A player stretching to reach a high ball in front of the goal."],
    [3 / 2, "Two players on the ground after a challenge."],
    [3 / 2, "Water running down a player’s face as he cools off."],
    [3 / 2, "Players in red running, blurred by the speed of the camera."],
    [3 / 2, "Two players from behind, shirts numbered 30 and 11."],
    [3 / 2, "A player from behind, both thumbs pointing to the number 3 on his shirt."],
    [3 / 2, "A goalkeeper in gloves waiting on his line."],
  ]) },
  { title: "Bangalore / Streets", chapter: "photography", description: "Skateboards, flower sellers and a table of old cameras, on the streets of Bangalore.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("bangalore-streets", [
    [2 / 3, "A skateboarder in mid-air with the board spinning below."],
    [2 / 3, "A skateboarder popping a board up while a friend watches."],
    [2 / 3, "A skateboarder landing a trick on a shaded road."],
    [2 / 3, "A flower seller holding a bunch of purple, red and white flowers."],
    [2 / 3, "A flower seller wrapping stems in paper."],
    [3 / 2, "An old twin-lens camera on its leather case, surrounded by film cameras."],
    [2 / 3, "A man in a red shirt and blue helmet talking on the phone."],
    [2 / 3, "A bearded man in a green kurta and grey waistcoat walking past shops."],
    [2 / 3, "A golden retriever squinting in the sun."],
  ]) },
  { title: "Pink Season / Bangalore", chapter: "photography", description: "Trees in full pink bloom against a Bangalore sky.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("pink-season", [
    [3 / 2, "A cluster of pink blossom on a dark branch."],
    [3 / 2, "Pink blossom spreading across a pale sky."],
    [3 / 2, "Blossom in shade and sun under a clear blue sky."],
    [3 / 2, "One pink cluster held up on a thin branch."],
    [3 / 2, "Pale pink flowers hanging from a branch."],
    [3 / 2, "Branches crowded with light pink flowers."],
    [3 / 2, "Trumpet-shaped flowers catching low sunlight."],
    [2 / 3, "The edge of a tall tree in bloom against a white sky."],
  ]) },
  { title: "Birds / Wait for It", chapter: "photography", description: "Birds in gardens, on wires and over the water at Kadamakudy.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("birds", [
    [2400 / 1459, "A peafowl’s green neck and crest, seen through branches."],
    [3 / 2, "A kingfisher with bright blue wings on a metal beam."],
    [3 / 2, "A peafowl standing on a mossy wall."],
    [3 / 2, "Cormorants on a flowering branch against a blue sky."],
    [3 / 2, "A black and white bird with its tail raised, on an old wall."],
    [3 / 2, "A heron standing in rippling golden water."],
    [3 / 2, "A peafowl looking out between tree trunks."],
    [2 / 3, "A black bird with a forked tail on a wire."],
    [2 / 3, "A small brown bird on a post in the water."],
  ]) },
  { title: "Wings / Butterflies and Dragonflies", chapter: "photography", description: "Small wings, close up, in the few seconds before they leave.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("wings", [
    [3 / 2, "A black butterfly with bright green spots feeding on pink and yellow flowers."],
    [3 / 2, "A brown butterfly edged with white dots on a yellow flower."],
    [3 / 2, "A black and pale blue butterfly resting on a leaf."],
    [3 / 2, "An orange butterfly on a small white flower."],
    [3 / 2, "A dark butterfly with raised wings among green leaves."],
    [3 / 2, "An orange butterfly with open wings against a dark background."],
    [3 / 2, "A red dragonfly on the tip of a lotus bud."],
    [3 / 2, "A bright red dragonfly on a wooden stake."],
    [3 / 2, "A dragonfly with its wings spread, against soft green."],
    [3 / 2, "A red dragonfly on a rusted rail."],
  ]) },
  { title: "Drawn in the Dark / Light Painting", chapter: "photography", description: "Long exposures of moving light, drawn in the air at night.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("drawn-in-the-dark", [
    [3 / 2, "An orange burst of light inside a glowing ring."],
    [3 / 2, "Bands of pink, blue and rainbow light running across black."],
    [3 / 2, "A striped arc of red, blue and violet light."],
    [3 / 2, "A bright blue ring of light around a dim figure."],
    [3 / 2, "A single pink ribbon of light looping across black."],
    [3 / 2, "Orange light wrapped around a figure in the dark."],
    [3 / 2, "Stripes and curls of teal, yellow and blue light above a paved yard."],
    [3 / 2, "A heart drawn in orange light."],
  ]) },
  { title: "Snow Line / Mountains", chapter: "photography", description: "Snow on the ridges, cloud on the snow, and one very well-dressed goat.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("snow-line", [
    [3 / 2, "A snow-covered peak above dark forest."],
    [3 / 2, "A jagged, snow-dusted ridge under heavy cloud."],
    [3 / 2, "Mist rising between dark slopes and snowy mountains."],
    [3 / 2, "A bare tree in front of a wide snowy mountain."],
    [3 / 2, "A snowy ridge behind a dark wooded slope."],
    [3 / 2, "A hill under low cloud across a grey lake."],
    [3 / 2, "Three tall conifers against a grey sky."],
    [2 / 3, "An open umbrella resting on wet paving."],
    [2 / 3, "A long-haired white goat wearing sunglasses and pink pom-poms."],
  ]) },
  { title: "Cherai / The Net", chapter: "photography", description: "A fisherman casts his net at dusk, and the hours before it on Cherai beach.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("cherai-beach", [
    [3 / 2, "A fisherman throwing a net into the waves at dusk."],
    [3 / 2, "The net opening in the air above the fisherman’s hand."],
    [3 / 2, "A fisherman gathering his net at the edge of the sea."],
    [3 / 2, "A wave breaking over dark rocks."],
    [3 / 2, "A person under a blue umbrella facing a bright sea."],
    [3 / 2, "Two people sharing a blue umbrella at the waterline."],
    [3 / 2, "Spray rising behind a mossy rock."],
    [3 / 2, "Foam pouring over a rock in low sun."],
  ]) },
  { title: "Car Show / Close Up", chapter: "photography", description: "Badges, grilles and engine bays from a car show, one detail at a time.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("car-show-details", [
    [3 / 2, "The GT4 badge beside the air intake of a red Porsche."],
    [3 / 2, "A turbocharged engine under an open bonnet."],
    [3 / 2, "The headlamp of a red Porsche."],
    [3 / 2, "The upright chrome grille of an old saloon."],
    [2 / 3, "A silver cobra on a honeycomb grille."],
    [2 / 3, "A bronze multi-spoke wheel on a red car."],
    [2 / 3, "A pale blue classic car with a round headlamp."],
    [2 / 3, "A Porsche crest on an orange-red bonnet."],
  ]) },
  { title: "Ink and Water", chapter: "photography", description: "Red ink falling through a glass of water, lit in pink and violet.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("ink-and-water", [
    [2 / 3, "Red ink twisting through a glass of water in violet light."],
    [2 / 3, "Threads of red ink sinking to the bottom of a glass."],
    [2 / 3, "The first faint strands of ink in clear water."],
    [2 / 3, "Bubbles clinging to a glass of red and violet liquid."],
    [3 / 2, "Red liquid moving against magenta glass, close up."],
  ]) },
  { title: "Fort Kochi / Doors and Walls", chapter: "photography", featured: true, description: "Old doors, painted walls and tiled roofs along the streets of Fort Kochi.", credits: [{ role: "Camera", name: "Nikon" }], ...series("fort-kochi-doors-and-walls", [
    [1, "Two painted birds on a worn yellow wall, either side of an old wooden door."],
    [1, "A dark timber gate beside an arched window in an ochre wall."],
    [1, "Three blue doors under faded yellow arches."],
    [1, "A slate-blue double door in a white wall, with green leaves beside it."],
    [1, "A white door and a small tiled roof on a bright red wall."],
    [1, "An open doorway in a red café wall, with a painting of a coffee cup outside."],
    [1, "A paved lane between old shops, leading to a clock tower."],
    [1, "Pink bougainvillea climbing past a clock on a cream building."],
    [1, "A square clock face on a white wall under a tiled roof."],
    [1, "Two painted figures running across a pale wall beside a wooden door."],
    [1, "A green gate with a small arched opening on to a garden."],
    [1, "A white shopfront with black shutters, a tiled canopy and an arched shelf."],
  ]) },
  { title: "Fort Kochi / People", chapter: "photography", description: "What makes a place great is the people there. Unposed moments from the beach and the streets.", ...series("fort-kochi-people", [
    [3 / 2, "A couple on a bench facing the sea while someone walks along the shore."],
    [4 / 5, "Two people sharing one bicycle, seen from behind, on a street of small shops."],
    [4 / 5, "A photographer resting on a green bench in front of a mural."],
    [3 / 2, "Three silhouettes walking at the edge of the waves."],
    [3 / 2, "Three friends talking on a ledge among tree roots."],
    [4 / 5, "A visitor browsing a row of street stalls."],
    [4 / 5, "A traveller laughing outside a café."],
    [4 / 3, "A man with a camera in front of a bright yellow wall and an arched window."],
    [3 / 2, "Someone sitting alone on dark, wet sand."],
  ]) },
  { title: "Fort Kochi / Evening Light", chapter: "photography", description: "Different shades, same peace. One shoreline as the sky goes from gold to violet.", ...series("fort-kochi-evening-light", [
    [1, "A Chinese fishing net in silhouette against a gold and grey sunset."],
    [1, "A passenger boat in silhouette crossing bright evening water."],
    [1, "A pink and violet sky over dark waves, with a ship on the horizon."],
    [1, "Birds scattered across a pale pink sky."],
    [1, "A violet evening over still water, with harbour lights in the distance."],
  ]) },
  { title: "Fortuner / Drawn in Light", chapter: "photography", featured: true, description: "A 2011 Toyota Fortuner, light-painted at night with a long exposure.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("fortuner-drawn-in-light", [
    [1439 / 986, "A white Toyota Fortuner at night with a ribbon of white light drawn behind it."],
    [2880 / 986, "The front of a white Fortuner, with waves of light sweeping out on both sides."],
  ]) },
  { title: "Mostra d’Auto / Car Show", chapter: "photography", description: "Paint, metal and red carpet at Mostra d’Auto, an MEC car show.", credits: [{ role: "Camera", name: "OnePlus phone" }], ...series("mostra-d-auto", [
    [1, "A deep red BMW reflecting the drapes above it."],
    [1, "A red sports car and a painted pink one under coloured drapes."],
    [1, "An orange multi-spoke wheel on a dark car."],
    [1, "The yellow headlamp and white wheel of a classic yellow car."],
    [1, "The front of a bright yellow BMW."],
  ]) },
  { title: "Hidden in Plain Sight / Macro", chapter: "photography", description: "Small lives and small weather, close enough to notice.", ...series("hidden-in-plain-sight", [
    [3 / 4, "An orange spider hanging among fine green stems."],
    [16 / 9, "A slender insect lit from behind as it feeds on a dark, wet surface."],
    [3 / 4, "A green and gold fly resting on a pale wall."],
    [3 / 4, "A drop of water on the tip of a twig, holding an upside-down garden."],
    [3 / 4, "Rain beading along a broad green leaf."],
  ]) },
  { title: "Nature’s Finest / Flowers", chapter: "photography", description: "A few of nature’s finest, all photographed on a phone.", credits: [{ role: "Camera", name: "Nothing Phone (3a) Pro" }], ...series("natures-finest", [
    [1, "A pink and white striped lily, fully open."],
    [1, "A small dark bee inside an orange flower."],
    [1, "A single daisy held between two fingers."],
    [1, "A deep pink rose in full bloom."],
    [1, "A desert rose with pink-edged petals."],
    [1, "Peach chrysanthemums against red earth."],
  ]) },
  { title: "From a Distance / Street Portraits", chapter: "photography", description: "Long-distance portraits from everyday streets, photographed on a phone.", credits: [{ role: "Camera", name: "Nothing Phone (3a) Pro" }], ...series("street-from-a-distance", [
    [1, "A man in a blue shirt looking in through a car window."],
    [1, "A woman in a red and gold sari with flowers in her hair, looking down at a small fan."],
    [1, "A delivery rider in orange among parked motorcycles."],
    [1, "A white-haired man in a pink shirt, seen over the roof of a car."],
    [1, "Three men resting on a kerb."],
  ]) },
  { title: "St. Chavara / Silhouette", chapter: "photography", description: "The statue of St. Chavara at Rajagiri, with the evening sun in its hands.", ...series("st-chavara-silhouette", [
    [1151 / 1440, "A statue in silhouette, its hands around the evening sun."],
  ]) },
  { slug: "raft-black-and-white", title: "Raft / Black and White", chapter: "photography", ratio: 2560 / 1707, photos: [{ src: "/images/hero/raft.jpg", ratio: 2560 / 1707, alt: "A person paddling a bamboo raft across bright water, framed by dark leaves." }], description: "A person paddles a bamboo raft across bright water, seen through dark leaves.", credits: [{ role: "Camera", name: "Nothing Phone (3a) Pro" }], alt: "A person paddling a bamboo raft across bright water, framed by dark leaves." },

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
  { title: "SSET MUN / Photographs", chapter: "mun", featured: true, description: "Placards, points of order and handwritten notes: a Model UN conference from inside the committee rooms.", credits: [{ role: "Camera", name: "Nikon D5600" }], ...series("ssetmun-photographs", [
    [3 / 2, "A delegate in a suit speaking, papers in hand."],
    [3 / 2, "Delegates raising their country placards."],
    [3 / 2, "A delegate in a white headscarf writing notes."],
    [3 / 2, "A delegate in a red jacket making a point to the dais."],
    [3 / 2, "A delegate behind the Spain placard."],
    [3 / 2, "Three delegates in discussion."],
    [3 / 2, "A speaker seen from behind, facing the hall."],
    [3 / 2, "Delegates in a lively discussion."],
    [3 / 2, "Placards raised towards the stage."],
    [3 / 2, "The Denmark delegate writing at a desk."],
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
