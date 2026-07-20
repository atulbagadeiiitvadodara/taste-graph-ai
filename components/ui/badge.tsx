import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "brand" | "accent" | "purple" | "teal" | "neutral";

const toneClasses: Record<BadgeTone, string> = {
  brand: "bg-[var(--color-brand)]/10 text-[var(--color-brand)]",
  accent: "bg-[var(--color-accent-bg)] text-[var(--color-accent-text)]",
  purple: "bg-[var(--color-purple-bg)] text-[var(--color-purple-text)]",
  teal: "bg-[var(--color-teal-bg)] text-[var(--color-teal-text)]",
  neutral: "bg-[var(--color-surface-2)] text-[var(--color-text-secondary)]",
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
