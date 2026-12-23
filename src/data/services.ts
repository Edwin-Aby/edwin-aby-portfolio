export type ServiceItem = { number: string; title: string; medium: string; description: string; for: string };
export const services: ServiceItem[] = [
  { number: "01", title: "Architectural photography", medium: "STILL IMAGE", description: "Carefully composed photography that brings a building’s form, material and relationship with light into focus.", for: "architects, developers" },
  { number: "02", title: "Interior photography", medium: "STILL IMAGE", description: "A considered view of layout, material, detail and atmosphere within a space.", for: "interior designers, studios" },
  { number: "03", title: "Hospitality & commercial photography", medium: "STILL IMAGE", description: "Photography for places and businesses, shaped around the experience they want people to understand.", for: "hotels, restaurants, cafés, small businesses" },
  { number: "04", title: "Architecture films & walkthroughs", medium: "MOVING IMAGE", description: "Moving-image presentations that let viewers follow a space and its details over time.", for: "architects, real-estate developers" },
  { number: "05", title: "Brand & promotional films", medium: "MOVING IMAGE", description: "Visual stories for a brand, product or place, planned to communicate a clear point of view.", for: "brands, independent businesses" },
  { number: "06", title: "Social reels & short-form content", medium: "SHORT FORM", description: "Vertical and short-form edits made for social channels and creator-led projects.", for: "businesses, content creators" },
  { number: "07", title: "Video editing", medium: "POST-PRODUCTION", description: "A considered edit that brings footage, pacing and sound into a coherent story.", for: "filmmakers, brands, creators" },
];
