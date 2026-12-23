export type ServiceItem = { title: string; description: string; for: string; /** Slug of a work that shows it. */ example: string };
export const services: ServiceItem[] = [
  { title: "Architectural photography", description: "Carefully composed photography that brings a building’s form, material and relationship with light into focus.", for: "architects and developers", example: "fort-kochi-doors-and-walls" },
  { title: "Interior photography", description: "A considered view of layout, material, detail and atmosphere within a space.", for: "interior designers and studios", example: "psb-architects-interior-reel" },
  { title: "Hospitality & commercial photography", description: "Photography for places and businesses, shaped around the experience they want people to understand.", for: "hotels, restaurants, cafés and small businesses", example: "fortuner-drawn-in-light" },
  { title: "Architecture films & walkthroughs", description: "Moving-image presentations that let viewers follow a space and its details over time.", for: "architects and real-estate developers", example: "psb-architects-thrissur-exterior" },
  { title: "Brand & promotional films", description: "Visual stories for a brand, product or place, planned to communicate a clear point of view.", for: "brands and independent businesses", example: "goexotic-unvault-lab-reel" },
  { title: "Social reels & short-form content", description: "Vertical and short-form edits made for social channels and creator-led projects.", for: "businesses and content creators", example: "uplivo-portrait-reel-2" },
  { title: "Video editing", description: "A considered edit that brings footage, pacing and sound into a coherent story.", for: "filmmakers, brands and creators", example: "voicehunt-26-teaser" },
];
