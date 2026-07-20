import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { TasteProfile } from "./types";

const DB_NAME = "tastegraph-db";
const DB_VERSION = 1;
const STORE_NAME = "profile";
const PROFILE_KEY = "current";

interface TasteGraphDB extends DBSchema {
  profile: {
    key: string;
    value: TasteProfile;
  };
}

let dbPromise: Promise<IDBPDatabase<TasteGraphDB>> | null = null;

function getDB() {
  if (typeof window === "undefined") {
    throw new Error("IndexedDB is only available in the browser");
  }
  if (!dbPromise) {
    dbPromise = openDB<TasteGraphDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      },
    });
  }
  return dbPromise;
}

export async function loadProfile(): Promise<TasteProfile | null> {
  const db = await getDB();
  const value = await db.get(STORE_NAME, PROFILE_KEY);
  return value ?? null;
}

export async function saveProfile(profile: TasteProfile): Promise<void> {
  const db = await getDB();
  await db.put(STORE_NAME, profile, PROFILE_KEY);
}

export async function clearProfile(): Promise<void> {
  const db = await getDB();
  await db.delete(STORE_NAME, PROFILE_KEY);
}
