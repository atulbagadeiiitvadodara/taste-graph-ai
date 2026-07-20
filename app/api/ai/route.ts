import { NextResponse } from "next/server";
import { generateObject } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { aiInsightsSchema, aiRequestSchema } from "@/lib/schema";
import type { AIInsights } from "@/lib/types";
import { buildMockInsights } from "./mock";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are the insight engine behind TasteGraph AI.
You receive a user's free-form taste profile across categories (movies, books, music, games, travel, food, hobbies).
Return ONLY structured data matching the given schema.
Never return markdown, prose, or explanations - every field is consumed directly by a UI, not read by a human as text.
Keep each personality/trait entry to 1-3 words. Keep each recommendation entry to a short title only (no explanations).
Base every recommendation on genuine associations with the user's stated tastes - do not pad with generic popular picks.`;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = aiRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request body", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { items } = parsed.data;
  const totalItems = Object.values(items).reduce((sum, list) => sum + list.length, 0);
  if (totalItems === 0) {
    return NextResponse.json(
      { error: "Add at least one taste item before generating insights." },
      { status: 400 },
    );
  }

  const apiKey = process.env.OPENROUTER_API_KEY;

  // No key configured (e.g. local demo mode) - return deterministic mock
  // insights so the rest of the app remains fully usable offline.
  if (!apiKey) {
    const insights: AIInsights = buildMockInsights(items);
    return NextResponse.json({ insights, mock: true });
  }

  try {
    const openrouter = createOpenRouter({ apiKey });
    const model = openrouter(process.env.OPENROUTER_MODEL ?? "openai/gpt-4o-mini");

    const { object } = await generateObject({
      model,
      // "json" asks the model for a native JSON response instead of routing
      // through tool-calling. Tool-calling is the default ("auto") but many
      // OpenRouter models don't implement it in an OpenAI-compatible way,
      // which causes AI_NoObjectGeneratedError. JSON mode is much more
      // broadly supported.
      mode: "json",
      schema: aiInsightsSchema.omit({ generatedAt: true }),
      system: SYSTEM_PROMPT,
      prompt: `Here is the user's taste profile as JSON:\n${JSON.stringify(items, null, 2)}\n\nGenerate their personality insights and recommendations now.`,
    });

    const insights: AIInsights = {
      ...object,
      generatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ insights, mock: false });
  } catch (error) {
    if (error instanceof Error && "text" in error) {
      console.error("[/api/ai] Raw model output that failed to parse:", (error as { text?: string }).text);
    }
    console.error("[/api/ai] OpenRouter request failed:", error);
    return NextResponse.json(
      { error: "Failed to generate insights. Please try again." },
      { status: 502 },
    );
  }
}