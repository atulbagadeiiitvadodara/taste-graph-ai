"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";

export function ChipInput({
  placeholder,
  items,
  onAdd,
  onRemove,
}: {
  placeholder: string;
  items: string[];
  onAdd: (value: string) => void;
  onRemove: (value: string) => void;
}) {
  const [draft, setDraft] = useState("");

  function commit() {
    if (draft.trim()) {
      onAdd(draft);
      setDraft("");
    }
  }

  return (
    <div>
      <Input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit();
          }
        }}
        placeholder={placeholder}
        className="mb-4 h-12 text-sm md:mb-6 md:text-base"
        aria-label={placeholder}
      />
      <div className="mb-8 flex flex-wrap justify-center gap-2 md:mb-10 md:gap-3">
        {items.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-bg)] px-3 py-1.5 text-[13px] text-[var(--color-accent-text)] md:px-4 md:py-2 md:text-sm"
          >
            {item}
            <button
              type="button"
              onClick={() => onRemove(item)}
              aria-label={`Remove ${item}`}
              className="text-[var(--color-accent-text)]/60 hover:text-[var(--color-accent-text)]"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
