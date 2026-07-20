import { z } from "zod";
import { TASTE_CATEGORIES } from "./types";

export const tasteCategorySchema = z.enum(TASTE_CATEGORIES);

export const categoryItemsSchema = z.object({
  movies: z.array(z.string()),
  books: z.array(z.string()),
  music: z.array(z.string()),
  games: z.array(z.string()),
  travel: z.array(z.string()),
  food: z.array(z.string()),
  hobbies: z.array(z.string()),
});

/** Schema the AI's structured output must satisfy. Used both to instruct
 * the model (generateObject) and to validate whatever comes back. */
export const aiRecommendationsSchema = z.object({
  movies: z.array(z.string()).max(8),
  books: z.array(z.string()).max(8),
  music: z.array(z.string()).max(8),
  travel: z.array(z.string()).max(8),
  games: z.array(z.string()).max(8),
  podcasts: z.array(z.string()).max(8),
  courses: z.array(z.string()).max(8),
});

export const aiInsightsSchema = z.object({
  personality: z.array(z.string()).min(1).max(6),
  traits: z.array(z.string()).min(1).max(8),
  genres: z.array(z.string()).max(10),
  recommendations: aiRecommendationsSchema,
  generatedAt: z.string(),
});

export const userPreferencesSchema = z.object({
  theme: z.enum(["light", "dark"]),
});

export const tasteProfileSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  items: categoryItemsSchema,
  insights: aiInsightsSchema.nullable(),
  preferences: userPreferencesSchema,
});

export const tasteProfileExportSchema = z.object({
  version: z.literal(1),
  exportedAt: z.string(),
  profile: tasteProfileSchema,
});

/** Request body for POST /api/ai */
export const aiRequestSchema = z.object({
  items: categoryItemsSchema,
});

export type AIRequestBody = z.infer<typeof aiRequestSchema>;
