/**
 * Core domain model for TasteGraph AI.
 *
 * Every screen, the React Flow graph, AI prompts, export/import, and
 * IndexedDB persistence all derive from `TasteProfile`. Nothing else in the
 * app should invent its own shape for this data
 */

export const TASTE_CATEGORIES = [
  "movies",
  "books",
  "music",
  "games",
  "travel",
  "food",
  "hobbies",
] as const;

export type TasteCategory = (typeof TASTE_CATEGORIES)[number];

/** Free-form items the user has entered for a single category. */
export type CategoryItems = Record<TasteCategory, string[]>;

export interface AIRecommendations {
  movies: string[];
  books: string[];
  music: string[];
  travel: string[];
  games: string[];
  podcasts: string[];
  courses: string[];
}

/**
 * Structured, non-prose output from the AI. The model is instructed to
 * return only this shape - no markdown, no paragraphs. React is entirely
 * responsible for turning this into UI and into the graph.
 */
export interface AIInsights {
  personality: string[];
  traits: string[];
  genres: string[];
  recommendations: AIRecommendations;
  generatedAt: string;
}

export interface UserPreferences {
  theme: "light" | "dark";
}

export interface TasteProfile {
  /** Stable client-generated id, e.g. crypto.randomUUID(). */
  id: string;
  createdAt: string;
  updatedAt: string;
  items: CategoryItems;
  insights: AIInsights | null;
  preferences: UserPreferences;
}

/** Shape written to / read from `tastegraph.json` on export/import. */
export interface TasteProfileExport {
  version: 1;
  exportedAt: string;
  profile: TasteProfile;
}

export function createEmptyTasteProfile(): TasteProfile {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    items: {
      movies: [],
      books: [],
      music: [],
      games: [],
      travel: [],
      food: [],
      hobbies: [],
    },
    insights: null,
    preferences: {
      theme: "light",
    },
  };
}

export function hasAnyTasteItems(profile: TasteProfile): boolean {
  return TASTE_CATEGORIES.some((category) => profile.items[category].length > 0);
}
