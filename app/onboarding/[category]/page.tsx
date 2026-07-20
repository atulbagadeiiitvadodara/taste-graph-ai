"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CATEGORY_CONFIG, CATEGORY_ORDER, nextCategory, previousCategory } from "@/lib/categories";
import type { TasteCategory } from "@/lib/types";
import { useTasteProfileStore } from "@/lib/store";
import { useTasteProfileHydration } from "@/hooks/useTasteProfile";
import { ChipInput } from "@/components/onboarding/ChipInput";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export default function CategoryStepPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categoryParam } = use(params);
  const router = useRouter();
  useTasteProfileHydration();

  const isValidCategory = (CATEGORY_ORDER as string[]).includes(categoryParam);
  const category = categoryParam as TasteCategory;

  useEffect(() => {
    if (!isValidCategory) {
      router.replace("/onboarding/movies");
    }
  }, [isValidCategory, router]);

  const items = useTasteProfileStore((state) => state.profile.items[category] ?? []);
  const addItem = useTasteProfileStore((state) => state.addItem);
  const removeItem = useTasteProfileStore((state) => state.removeItem);

  if (!isValidCategory) return null;

  const config = CATEGORY_CONFIG[category];
  const stepIndex = CATEGORY_ORDER.indexOf(category);
  const back = previousCategory(category);
  const forward = nextCategory(category);

  return (
    <main className="mx-auto max-w-xl px-6 py-12 text-center md:max-w-3xl md:px-8 md:py-12 lg:max-w-4xl lg:py-12 md:rounded-[var(--radius-xl)] md:border md:border-[var(--color-border)] md:bg-[var(--color-surface-1)] md:px-10 md:py-14 md:mt-20">
      <div className="mb-6 flex items-center justify-between md:mb-8">
        <Link
          href={back ? `/onboarding/${back}` : "/"}
          className="text-sm text-[var(--color-text-secondary)] md:text-base"
        >
          ← Back
        </Link>
        <span className="text-xs text-[var(--color-text-muted)] md:text-sm">
          Step {stepIndex + 1} of {CATEGORY_ORDER.length}
        </span>
      </div>

      <Progress value={stepIndex + 1} max={CATEGORY_ORDER.length} className="mb-10 md:mb-12" />

      <h2 className="mb-1.5 text-xl font-semibold md:mb-3 md:text-3xl lg:text-4xl">
        {config.title}
      </h2>
      <p className="mb-6 text-sm text-[var(--color-text-secondary)] md:mb-8 md:text-base lg:text-lg">
        {config.prompt}
      </p>

      <ChipInput
        placeholder={config.placeholder}
        items={items}
        onAdd={(value) => addItem(category, value)}
        onRemove={(value) => removeItem(category, value)}
      />

      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:gap-6">
        <Button
          variant="secondary"
          onClick={() => back && router.push(`/onboarding/${back}`)}
          disabled={!back}
          className="min-w-[110px] md:h-12 md:px-6 md:text-base"
        >
          Back
        </Button>
        <Button
          variant="primary"
          onClick={() =>
            router.push(forward ? `/onboarding/${forward}` : "/onboarding/review")
          }
          className="min-w-[110px] md:h-12 md:px-6 md:text-base"
        >
          {forward ? "Continue" : "Review"} →
        </Button>
      </div>
    </main>
  );
}
