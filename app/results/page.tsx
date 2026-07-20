"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { TasteGraphCanvas } from "@/components/graph/TasteGraphCanvas";
import { PersonalityPanel } from "@/components/results/PersonalityPanel";
import { RecommendationsPanel } from "@/components/results/RecommendationsPanel";
import { useTasteProfileStore } from "@/lib/store";
import { useTasteProfileHydration } from "@/hooks/useTasteProfile";
import { useGenerateInsights } from "@/hooks/useGenerateInsights";
import { downloadTasteProfile, parseTasteProfileFile, TasteProfileImportError } from "@/lib/export-import";
import { hasAnyTasteItems } from "@/lib/types";

export default function ResultsPage() {
  const hydrated = useTasteProfileHydration();
  const profile = useTasteProfileStore((state) => state.profile);
  const replaceProfile = useTasteProfileStore((state) => state.replaceProfile);
  const generate = useGenerateInsights();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState<string | null>(null);

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await parseTasteProfileFile(file);
      replaceProfile(imported);
      setImportError(null);
    } catch (err) {
      setImportError(
        err instanceof TasteProfileImportError ? err.message : "Import failed.",
      );
    } finally {
      e.target.value = "";
    }
  }

  if (!hydrated) {
    return (
      <div className="min-h-screen">
        <Header />
        <p className="px-6 py-12 text-center text-sm text-[var(--color-text-muted)]">
          Loading your taste profile…
        </p>
      </div>
    );
  }

  if (!hasAnyTasteItems(profile)) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="px-6 py-16 text-center">
          <p className="mb-4 text-sm text-[var(--color-text-secondary)]">
            You haven&apos;t added any tastes yet.
          </p>
          <Link
            href="/onboarding/movies"
            className="rounded-[var(--radius-md)] bg-[var(--color-brand)] px-5 py-2 text-sm text-white"
          >
            Start exploring
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header
        right={
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => downloadTasteProfile(profile)}>
              Export
            </Button>
            <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
              Import
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImport}
            />
          </div>
        }
      />

      <main className="mx-auto max-w-4xl px-6 py-8">
        {importError && (
          <p className="mb-4 text-center text-sm text-red-600">{importError}</p>
        )}

        <p className="mb-4 text-sm text-center font-medium md:text-2xl md:mb-8 md:font-semibold">Your taste graph</p>
        <TasteGraphCanvas profile={profile} />

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {profile.insights ? (
            <>
              <PersonalityPanel insights={profile.insights} />
              <RecommendationsPanel insights={profile.insights} />
            </>
          ) : (
            <div className="md:col-span-2 text-center">
              <p className="mb-4 text-sm text-[var(--color-text-secondary)]">
                No AI insights yet - generate them from your taste profile.
              </p>
              <Button
                variant="primary"
                disabled={generate.isPending}
                onClick={() => generate.mutate(profile.items)}
              >
                {generate.isPending ? "Generating…" : "Generate insights"}
              </Button>
            </div>
          )}
        </div>

        {profile.insights && (
          <div className="mt-6 text-center">
            <Button
              variant="primary"
              size="sm"
              disabled={generate.isPending}
              onClick={() => generate.mutate(profile.items)}
            >
              {generate.isPending ? "Regenerating…" : "Regenerate insights"}
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
