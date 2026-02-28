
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

export const DIETARY_PREFERENCES = [
  "None",
  "Vegetarian",
  "Vegan",
  "Pescetarian",
  "Keto",
  "Paleo",
  "Low-Carb",
  "Gluten-Free",
  "Dairy-Free"
] as const;

export const COMMON_ALLERGIES = [
  "Nuts",
  "Dairy",
  "Eggs",
  "Soy",
  "Wheat",
  "Shellfish",
  "Fish"
] as const;
