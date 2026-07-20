import type { TasteCategory } from "./types";

export interface CategoryConfig {
  slug: TasteCategory;
  title: string;
  prompt: string;
  placeholder: string;
  icon: string;
  examples: string[];
}

export const CATEGORY_ORDER: TasteCategory[] = [
  "movies",
  "books",
  "music",
  "games",
  "travel",
  "food",
  "hobbies",
];

export const CATEGORY_CONFIG: Record<TasteCategory, CategoryConfig> = {
  movies: {
    slug: "movies",
    title: "What movies do you love?",
    prompt: "Add as many as you like. Free-form, no need to be precise.",
    placeholder: "Type a movie and press enter",
    icon: "movie",
    examples: ["Interstellar", "Arrival", "The Dark Knight"],
  },
  books: {
    slug: "books",
    title: "Which books do you like?",
    prompt: "Novels, non-fiction, anything that stuck with you.",
    placeholder: "Type a book and press enter",
    icon: "book",
    examples: ["Dune", "Project Hail Mary"],
  },
  music: {
    slug: "music",
    title: "What music do you love?",
    prompt: "Artists, albums, or genres you keep coming back to.",
    placeholder: "Type an artist, album, or genre",
    icon: "music",
    examples: ["Radiohead", "Lo-fi hip hop"],
  },
  games: {
    slug: "games",
    title: "Which games do you play?",
    prompt: "Video games, board games, anything you play.",
    placeholder: "Type a game and press enter",
    icon: "device-gamepad-2",
    examples: ["The Witness", "Slay the Spire"],
  },
  travel: {
    slug: "travel",
    title: "Where do you like to travel?",
    prompt: "Places you've loved or dream of visiting.",
    placeholder: "Type a place and press enter",
    icon: "map",
    examples: ["Kyoto", "Iceland"],
  },
  food: {
    slug: "food",
    title: "What food do you love?",
    prompt: "Cuisines, dishes, anything you'd order again.",
    placeholder: "Type a food or cuisine",
    icon: "tools-kitchen-2",
    examples: ["Ramen", "Ethiopian food"],
  },
  hobbies: {
    slug: "hobbies",
    title: "What are your hobbies?",
    prompt: "Anything you do for the love of it.",
    placeholder: "Type a hobby and press enter",
    icon: "sparkles",
    examples: ["Rock climbing", "Pottery"],
  },
};

export function nextCategory(current: TasteCategory): TasteCategory | null {
  const index = CATEGORY_ORDER.indexOf(current);
  return CATEGORY_ORDER[index + 1] ?? null;
}

export function previousCategory(current: TasteCategory): TasteCategory | null {
  const index = CATEGORY_ORDER.indexOf(current);
  return CATEGORY_ORDER[index - 1] ?? null;
}
