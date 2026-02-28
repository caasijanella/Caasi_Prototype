
export const CUISINES = [
  "Italian",
  "Mexican",
  "Indian",
  "Japanese",
  "French",
  "Thai",
  "Greek",
  "Spanish",
  "Chinese",
  "Turkish",
  "Korean",
  "Vietnamese",
  "Mediterranean",
  "American",
  "Middle Eastern"
] as const;

export type CuisineType = (typeof CUISINES)[number];
