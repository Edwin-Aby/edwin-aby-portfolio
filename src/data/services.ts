export type ServiceItem = { title: string; description: string; for: string; /** Slug of a work that shows it. */ example: string; /** Number of the photograph to show, when it is not the cover. */ photo?: number };
export const services: ServiceItem[] = [
  { title: "Architectural photography", description: "Carefully composed photography that brings a building’s form, material and relationship with light into focus.", for: "architects and developers", example: "doors-and-walls" },
  { title: "Interior photography", description: "A considered view of layout, material, detail and atmosphere within a space.", for: "interior designers and studios", example: "showroom-interiors", photo: 3 },
  { title: "Hospitality & commercial photography", description: "Photography for places and businesses, shaped around the experience they want people to understand.", for: "hotels, restaurants, cafés and small businesses", example: "gym-low-light" },
  { title: "Architecture films & walkthroughs", description: "Moving-image presentations that let viewers follow a space and its details over time.", for: "architects and real-estate developers", example: "curved-staircase" },
  { title: "Brand & promotional films", description: "Visual stories for a brand, product or place, planned to communicate a clear point of view.", for: "brands and independent businesses", example: "restobar-at-night" },
  { title: "Social reels & short videos", description: "Vertical and short edits made for social channels and creator-led projects.", for: "businesses and content creators", example: "waterside-house" },
  { title: "Video editing", description: "A considered edit that brings footage, pacing and sound into a coherent story.", for: "filmmakers, brands and creators", example: "behind-the-camera" },
];
