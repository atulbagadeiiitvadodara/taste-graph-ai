"use client";

import Link from "next/link";
import { useState } from "react";

const PILLARS = [
  { icon: "🔒", label: "Privacy first" },
  { icon: "💾", label: "Local first" },
  { icon: "✨", label: "AI enhanced" },
  { icon: "📡", label: "Offline friendly" },
];

export default function LandingPage() {
  const [openDialog, setOpenDialog] = useState<"how-it-works" | "privacy" | null>(null);

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-6 py-3.5 md:px-10">
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-md bg-[var(--color-brand)]" />
          <span className="text-[15px] font-medium">TasteGraph</span>
        </div>
        <nav className="hidden gap-6 text-sm text-[var(--color-text-secondary)] md:flex">
          <button
            type="button"
            onClick={() => setOpenDialog("how-it-works")}
            className="cursor-pointer text-base text-[var(--color-text-secondary)] transition hover:text-[var(--color-text-primary)]"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => setOpenDialog("privacy")}
            className="cursor-pointer text-base text-[var(--color-text-secondary)] transition hover:text-[var(--color-text-primary)]"
          >
            Privacy
          </button>
        </nav>
        <Link
          href="/onboarding/movies"
          className="rounded-[var(--radius-md)] border border-[var(--color-border-strong)] px-4 py-1.5 text-sm hover:bg-[var(--color-surface-2)] md:text-base"
        >
          Start exploring
        </Link>
      </header>

      <main className="mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center md:max-w-3xl md:py-24 lg:py-28">
        <span className="mb-5 inline-block rounded-full bg-[var(--color-accent-bg)] px-3 py-1 text-xs text-[var(--color-accent-text)] md:mb-6 md:px-4 md:py-1.5 md:text-sm">
          No sign-up needed. 100% local.
        </span>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight md:mb-4 md:text-5xl lg:text-6xl">
          Discover your taste graph
        </h1>
        <p className="mx-auto mb-7 max-w-md text-[15px] leading-7 text-[var(--color-text-secondary)] md:mb-8 md:max-w-xl md:text-[17px] lg:text-[18px]">
          Turn your favorite movies, books, music and more into an interactive
          map of who you are.
        </p>
        <div className="flex flex-wrap justify-center gap-3 md:mt-2 md:gap-4">
          <Link
            href="/onboarding/movies"
            className="rounded-[var(--radius-md)] bg-[var(--color-brand)] px-7 py-3 text-sm font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-brand-hover)] md:px-8 md:py-3.5 md:text-base"
          >
            Start exploring
          </Link>
        </div>
      </main>

      <section className="mx-auto flex max-w-2xl flex-wrap justify-center gap-10 border-t border-[var(--color-border)] px-6 py-8 md:max-w-3xl md:gap-12 md:py-10 lg:gap-14 lg:py-12">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.label}
            className="flex flex-col items-center gap-1.5 md:min-w-[120px] md:gap-2 md:rounded-[var(--radius-lg)] md:border md:border-[var(--color-border)] md:bg-[var(--color-surface-1)]/80 md:px-4 md:py-4"
          >
            <span aria-hidden className="text-lg md:text-xl">
              {pillar.icon}
            </span>
            <span className="text-xs text-[var(--color-text-secondary)] md:text-sm">
              {pillar.label}
            </span>
          </div>
        ))}
      </section>

      {openDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4 py-6">
          <div className="w-full max-w-xl rounded-[var(--radius-xl)] bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
                {openDialog === "how-it-works" ? "How it works" : "Privacy"}
              </h2>
              <button
                type="button"
                onClick={() => setOpenDialog(null)}
                className="cursor-pointer text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                Close
              </button>
            </div>
            <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
              {openDialog === "how-it-works" ? (
                "Add your favorite movies, books, music, games, travel spots, food, and hobbies — free-form, no wrong answers. We turn them into an interactive graph and ask AI to spot the patterns: your personality traits, your genres, and a set of recommendations picked just for you. Everything happens in your browser."
              ) : (
                "No sign-up, no accounts, no database. Your taste profile lives only in your browser's local storage — we never see it. The one time data leaves your device is when you hit \"Generate,\" and only your taste items are sent, nothing else. Export or delete everything, anytime."
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
