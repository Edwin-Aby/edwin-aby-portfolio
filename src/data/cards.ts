// The small, public side of the work list. Browsers download this; the full list in work.ts stays on the server.
export const chapters = [
  { id: "spaces", label: "Homes & Spaces", intro: "Houses, rooms and showrooms, and the light that moves through them." },
  { id: "portraits", label: "Portraits", intro: "Brides, studio faces, voices, and people met on the street." },
  { id: "events", label: "Events & Stage", intro: "Dance, live music, festivals and conferences." },
  { id: "films", label: "Short Films", intro: "Teasers and small stories with a build-up and a payoff." },
  { id: "cars", label: "Cars", intro: "New, old, and drawn in light." },
  { id: "nature", label: "Nature & Places", intro: "Fog, water, wings and flowers." },
] as const;
export type ChapterId = typeof chapters[number]["id"];

export type Card = {
  slug: string;
  title: string;
  chapter: ChapterId;
  /** Width divided by height of the picture. */
  ratio: number;
  alt: string;
  /** "0:38" for a film, "6 photos" for a series. */
  length?: string;
  cover: string;
  thumb: string;
  /** Silent clip for films, shown on hover. */
  preview?: string;
};
export const chapterLabel = (id: ChapterId) => chapters.find((chapter) => chapter.id === id)!.label;
