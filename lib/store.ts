import { create } from "zustand";
import {
  createEmptyTasteProfile,
  type AIInsights,
  type TasteCategory,
  type TasteProfile,
} from "./types";
import { loadProfile, saveProfile, clearProfile } from "./db";

interface TasteProfileState {
  profile: TasteProfile;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  addItem: (category: TasteCategory, value: string) => void;
  removeItem: (category: TasteCategory, value: string) => void;
  setInsights: (insights: AIInsights) => void;
  replaceProfile: (profile: TasteProfile) => void;
  reset: () => Promise<void>;
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;

/** Debounced autosave so rapid chip add/remove doesn't hammer IndexedDB. */
function scheduleAutosave(profile: TasteProfile) {
  if (typeof window === "undefined") return;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    void saveProfile(profile);
  }, 300);
}

function touch(profile: TasteProfile): TasteProfile {
  return { ...profile, updatedAt: new Date().toISOString() };
}

export const useTasteProfileStore = create<TasteProfileState>((set, get) => ({
  profile: createEmptyTasteProfile(),
  hydrated: false,

  hydrate: async () => {
    if (get().hydrated) return;
    const stored = await loadProfile();
    set({
      profile: stored ?? createEmptyTasteProfile(),
      hydrated: true,
    });
  },

  addItem: (category, rawValue) => {
    const value = rawValue.trim();
    if (!value) return;
    const current = get().profile;
    if (current.items[category].some((v) => v.toLowerCase() === value.toLowerCase())) {
      return;
    }
    const next = touch({
      ...current,
      items: {
        ...current.items,
        [category]: [...current.items[category], value],
      },
    });
    set({ profile: next });
    scheduleAutosave(next);
  },

  removeItem: (category, value) => {
    const current = get().profile;
    const next = touch({
      ...current,
      items: {
        ...current.items,
        [category]: current.items[category].filter((v) => v !== value),
      },
    });
    set({ profile: next });
    scheduleAutosave(next);
  },

  setInsights: (insights) => {
    const current = get().profile;
    const next = touch({ ...current, insights });
    set({ profile: next });
    scheduleAutosave(next);
  },

  replaceProfile: (profile) => {
    set({ profile, hydrated: true });
    scheduleAutosave(profile);
  },

  reset: async () => {
    await clearProfile();
    set({ profile: createEmptyTasteProfile() });
  },
}));
