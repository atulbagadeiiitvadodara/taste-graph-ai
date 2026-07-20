"use client";

import { useMutation } from "@tanstack/react-query";
import { aiInsightsSchema } from "@/lib/schema";
import { useTasteProfileStore } from "@/lib/store";
import type { CategoryItems } from "@/lib/types";

interface GenerateInsightsResponse {
  insights: unknown;
  mock: boolean;
  error?: string;
}

async function requestInsights(items: CategoryItems) {
  const response = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });

  const data: GenerateInsightsResponse = await response.json();

  if (!response.ok) {
    throw new Error(data.error ?? "Failed to generate insights.");
  }

  const parsed = aiInsightsSchema.safeParse(data.insights);
  if (!parsed.success) {
    throw new Error("The AI response didn't match the expected format.");
  }

  return { insights: parsed.data, mock: data.mock };
}

export function useGenerateInsights() {
  const setInsights = useTasteProfileStore((state) => state.setInsights);

  return useMutation({
    mutationFn: requestInsights,
    onSuccess: ({ insights }) => {
      setInsights(insights);
    },
  });
}
