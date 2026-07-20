"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { CATEGORY_CONFIG, CATEGORY_ORDER } from "@/lib/categories";
import { useTasteProfileStore } from "@/lib/store";
import { useTasteProfileHydration } from "@/hooks/useTasteProfile";
import { useGenerateInsights } from "@/hooks/useGenerateInsights";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ReviewPage() {
  const router = useRouter();
  useTasteProfileHydration();

  const items = useTasteProfileStore((state) => state.profile.items);
  const removeItem = useTasteProfileStore((state) => state.removeItem);
  const generate = useGenerateInsights();

  const totalItems = CATEGORY_ORDER.reduce((sum, c) => sum + items[c].length, 0);

  async function handleGenerate() {
    await generate.mutateAsync(items);
    router.push("/results");
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="mb-8 text-center">
        <h2 className="mb-1.5 text-xl font-medium md:mb-6 md:text-4xl md:font-semibold">
          Review your taste profile
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)] md:text-base">
          Everything below stays on your device until you choose to generate insights.
        </p>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-2 md:max-w-8xl">
        {CATEGORY_ORDER.map((category) => (
          <Card key={category} className="md:min-w-[250px]">
            <CardContent className="pt-5">
              <div className="mb-2 flex items-center justify-between md:mb-3 md:min-h-[32px]">
                <h3 className="text-sm font-medium">{CATEGORY_CONFIG[category].title}</h3>
                <Link
                  href={`/onboarding/${category}`}
                  className="text-xs text-[var(--color-accent-text)]"
                >
                  Edit
                </Link>
              </div>
              {items[category].length === 0 ? (
                <p className="text-xs text-[var(--color-text-muted)]">Nothing added yet.</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {items[category].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-2)] px-2.5 py-1 text-xs"
                    >
                      {item}
                      <button
                        onClick={() => removeItem(category, item)}
                        aria-label={`Remove ${item}`}
                        className="text-[var(--color-text-muted)]"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {generate.isError && (
        <p className="mb-4 text-center text-sm text-red-600">
          {(generate.error as Error).message}
        </p>
      )}

      <div className="flex flex-col items-center gap-3 md:mt-12 md:justify-between">
        <Button
          variant="primary"
          size="lg"
          disabled={totalItems === 0 || generate.isPending}
          onClick={handleGenerate}
        >
          {generate.isPending ? "Generating…" : "Generate my taste graph"}
        </Button>
        {totalItems === 0 && (
          <p className="text-xs text-[var(--color-text-muted)] md:text-base md:mt-4">
            Add at least one item in any category to continue.
          </p>
        )}
      </div>
    </main>
  );
}
