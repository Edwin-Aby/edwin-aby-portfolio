export const portfolioCategories = ["Photography", "Architecture", "Interiors", "Hospitality", "Commercial", "Reels", "Videos"] as const;
export type PortfolioCategory = typeof portfolioCategories[number];
export type WorkAspectRatio = "portrait" | "landscape" | "square" | "wide" | "vertical";
export type WorkFormat = "Reel" | "Short-form Video" | "Personal Video";
export type WorkFilterId = "all" | "photography" | "architecture-interiors" | "hospitality" | "commercial" | "moving-image" | "reels" | "short-form-videos" | "nature-personal";
export type ProjectCredit = { role: string; name: string };
export type ProjectDetail = { label: string; value: string };
export type GalleryImage = { src: string; alt: string };
export type WorkItem = {
  slug: string;
  title: string;
  kind: "Still" | "Motion";
  category: PortfolioCategory;
  format?: WorkFormat;
  collections?: ("Nature & Personal Work")[];
  aspectRatio?: WorkAspectRatio;
  year?: string;
  image?: string;
  poster?: string;
  gallery?: GalleryImage[];
  video?: string;
  videoMimeType?: string;
  externalUrl?: string;
  featured?: boolean;
  description: string;
  alt?: string;
  role?: string;
  credits?: ProjectCredit[];
  details?: ProjectDetail[];
};

export const workFilters: { id: WorkFilterId; label: string; emptyTitle: string; emptyBody: string }[] = [
  { id: "all", label: "All Work", emptyTitle: "The index is open.", emptyBody: "The archive is ready for original photography, reels and personal video work. New work will appear here as it is added." },
  { id: "photography", label: "Photography", emptyTitle: "A study in light.", emptyBody: "Original still photography will be added when Edwin is ready to share it." },
  { id: "architecture-interiors", label: "Architecture & Interiors", emptyTitle: "Space, line, light.", emptyBody: "The built-environment collection is ready for original image and video work." },
  { id: "hospitality", label: "Hospitality", emptyTitle: "The feeling of a place.", emptyBody: "Original hospitality work will appear here when supplied." },
  { id: "commercial", label: "Commercial", emptyTitle: "Made for a point of view.", emptyBody: "Commercial photography and video will be added from approved original work." },
  { id: "moving-image", label: "Moving Image", emptyTitle: "Stories in motion.", emptyBody: "Reels, short videos and personal nature pieces share this space. Playback starts only when you choose it." },
  { id: "reels", label: "Reels", emptyTitle: "Short stories, in motion.", emptyBody: "Reels will use poster-first cards and click-to-play viewing." },
  { id: "short-form-videos", label: "Short-form Videos", emptyTitle: "A little time, well used.", emptyBody: "Short-form videos will appear here with their original aspect ratios and playback controls." },
  { id: "nature-personal", label: "Nature & Personal Work", emptyTitle: "Made for the looking.", emptyBody: "Personal and nature work will have room for its own pace and context." },
];

export function matchesWorkFilter(item: WorkItem, filter: WorkFilterId): boolean {
  switch (filter) {
    case "all": return true;
    case "photography": return item.kind === "Still";
    case "architecture-interiors": return item.category === "Architecture" || item.category === "Interiors";
    case "hospitality": return item.category === "Hospitality";
    case "commercial": return item.category === "Commercial";
    case "moving-image": return item.kind === "Motion";
    case "reels": return item.category === "Reels" || item.format === "Reel";
    case "short-form-videos": return item.category === "Videos" || item.format === "Short-form Video";
    case "nature-personal": return item.collections?.includes("Nature & Personal Work") ?? false;
  }
}

/** Silent five-second clip shown on hover and in the home strip. Make one for each new video (see README). */
export const previewFor = (item: WorkItem) => (item.video ? `/video-previews/${item.slug}.mp4` : undefined);

// Only add work Edwin has created and approved for publication.
// Place original media in public/images/work or public/videos; never use /references here.
export const work: WorkItem[] = [
  {
    slug: "psb-architects-thrissur-exterior",
    title: "PSB Architects / Exterior Reel",
    kind: "Motion",
    category: "Architecture",
    format: "Reel",
    aspectRatio: "vertical",
    poster: "/video-posters/psb-architects-thrissur-exterior.jpg",
    video: "/video-web/psb-architects-thrissur-exterior.mp4",
    videoMimeType: "video/mp4",
    featured: true,
    description: "A vertical architecture reel for PSB Architects in Thrissur.",
    alt: "The facade of a residence framed by palms and greenery.",
  },
  {
    slug: "psb-architects-interior-reel",
    title: "PSB Architects / Interior Reel",
    kind: "Motion",
    category: "Interiors",
    format: "Reel",
    aspectRatio: "vertical",
    poster: "/video-posters/psb-architects-interior.jpg",
    video: "/video-web/psb-thrissur-interior-reel.mp4",
    videoMimeType: "video/mp4",
    description: "An interior-focused vertical reel from PSB Architects in Thrissur.",
    alt: "A warm, wood-panelled living room with illuminated display shelves.",
  },
  {
    slug: "kayaltheeram-valluvassery",
    title: "Kayaltheeram / Valluvassery",
    kind: "Motion",
    category: "Hospitality",
    format: "Reel",
    aspectRatio: "vertical",
    poster: "/video-posters/kayaltheeram-valluvassery.jpg",
    video: "/video-web/kayaltheeram-valluvassery.mp4",
    videoMimeType: "video/mp4",
    featured: true,
    description: "A vertical reel of the backwaters and landscape around Kayaltheeram, Valluvassery.",
    alt: "A boat on calm backwaters framed by palms and greenery.",
  },
  {
    slug: "goexotic-unvault-lab-reel",
    title: "GoExotic / Unvault Lab",
    kind: "Motion",
    category: "Commercial",
    format: "Reel",
    aspectRatio: "vertical",
    poster: "/video-posters/unvault-goexotic.jpg",
    video: "/videos/GOEXOTICO%20Reel_01%20-%20Unvault%20Lab%20Final.mp4",
    videoMimeType: "video/mp4",
    featured: true,
    description: "A showroom reel for GoExotic at Unvault Lab.",
    alt: "A white car in the GoExotic showroom at Unvault Lab.",
  },
  {
    slug: "uplivo-portrait-reel",
    title: "Uplivo / Portrait Reel",
    kind: "Motion",
    category: "Reels",
    format: "Reel",
    aspectRatio: "vertical",
    poster: "/video-posters/uplivo-portrait-reel.jpg",
    video: "/video-web/uplivo-portrait-reel.mp4",
    videoMimeType: "video/mp4",
    description: "A portrait-led reel made for Uplivo.",
    alt: "A portrait subject framed against leafy greenery.",
  },
  {
    slug: "rset-samavarthana-graduation-robe-promo",
    title: "RSET Samavarthana / Graduation Robe",
    kind: "Motion",
    category: "Videos",
    format: "Short-form Video",
    aspectRatio: "landscape",
    poster: "/video-posters/rset-graduation-robe-promo.jpg",
    video: "/video-web/rset-graduation-robe-promo.mp4",
    videoMimeType: "video/mp4",
    description: "A promotional video for the RSET Samavarthana graduation robe.",
    alt: "A graduate walking through a bright campus hall.",
  },
  {
    slug: "raft-black-and-white",
    title: "Raft / Black and White",
    kind: "Still",
    category: "Photography",
    aspectRatio: "landscape",
    image: "/images/hero/raft.jpg",
    description: "A person paddles a bamboo raft across bright water, seen through dark leaves.",
    alt: "A person paddling a bamboo raft across bright water, framed by dark leaves.",
  },
];
