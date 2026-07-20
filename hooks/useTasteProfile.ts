"use client";

import { useEffect } from "react";
import { useTasteProfileStore } from "@/lib/store";

/** Call once near the root of the client tree to load the persisted profile. */
export function useTasteProfileHydration() {
  const hydrate = useTasteProfileStore((state) => state.hydrate);
  const hydrated = useTasteProfileStore((state) => state.hydrated);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return hydrated;
}
