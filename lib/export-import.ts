import { tasteProfileExportSchema } from "./schema";
import type { TasteProfile, TasteProfileExport } from "./types";

export function buildExportPayload(profile: TasteProfile): TasteProfileExport {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    profile,
  };
}

export function downloadTasteProfile(profile: TasteProfile): void {
  const payload = buildExportPayload(profile);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "tastegraph.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export class TasteProfileImportError extends Error {}

/** Parses + validates an uploaded tastegraph.json file. Never triggers an AI call. */
export async function parseTasteProfileFile(file: File): Promise<TasteProfile> {
  const text = await file.text();
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new TasteProfileImportError("That file isn't valid JSON.");
  }

  const result = tasteProfileExportSchema.safeParse(json);
  if (!result.success) {
    throw new TasteProfileImportError(
      "That file doesn't match the tastegraph.json format.",
    );
  }
  return result.data.profile;
}
