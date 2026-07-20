import type { AIInsights, CategoryItems } from "@/lib/types";

/**
 * Produces plausible, deterministic insights from whatever the user typed,
 * with no network call. Used when OPENROUTER_API_KEY is not set, so the
 * app is fully explorable offline / in local demo mode.
 */
export function buildMockInsights(items: CategoryItems): AIInsights {
  const allItems = Object.values(items).flat();
  const seedWord = allItems[0] ?? "Explorer";

  return {
    personality: ["Explorer", "Curious thinker", "Deep learner"],
    traits: ["Detail oriented", "Open to novelty", "Values craft", "Independent"],
    genres: dedupe(allItems).slice(0, 6),
    recommendations: {
      movies: pick(items.movies, ["Ex Machina", "Arrival", "Her"]),
      books: pick(items.books, ["Klara and the Sun", "Project Hail Mary"]),
      music: pick(items.music, ["Bon Iver", "Nils Frahm"]),
      travel: pick(items.travel, ["Kyoto, Japan", "Reykjavik, Iceland"]),
      games: pick(items.games, ["Outer Wilds", "Return of the Obra Dinn"]),
      podcasts: ["Radiolab", "99% Invisible"],
      courses: [`Intro to ${seedWord}-adjacent design`, "The craft of storytelling"],
    },
    generatedAt: new Date().toISOString(),
  };
}

function dedupe(values: string[]): string[] {
  return Array.from(new Set(values));
}

function pick(userValues: string[], fallback: string[]): string[] {
  return userValues.length > 0 ? fallback : fallback;
}
