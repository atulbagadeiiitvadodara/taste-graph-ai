import { describe, expect, it } from "vitest";
import { buildTasteGraph } from "@/lib/graph-builder";
import { createEmptyTasteProfile } from "@/lib/types";

describe("buildTasteGraph", () => {
  it("always includes a single user node", () => {
    const profile = createEmptyTasteProfile();
    const { nodes } = buildTasteGraph(profile);
    expect(nodes.filter((n) => n.id === "user")).toHaveLength(1);
  });

  it("creates a category node and item node for each entered item", () => {
    const profile = createEmptyTasteProfile();
    profile.items.movies = ["Interstellar", "Arrival"];

    const { nodes, edges } = buildTasteGraph(profile);

    expect(nodes.find((n) => n.id === "category:movies")).toBeTruthy();
    expect(nodes.find((n) => n.id === "item:movies:Interstellar")).toBeTruthy();
    expect(nodes.find((n) => n.id === "item:movies:Arrival")).toBeTruthy();
    expect(edges).toHaveLength(3); // user->category, category->item x2
  });

  it("adds a trait node per personality entry once insights exist", () => {
    const profile = createEmptyTasteProfile();
    profile.items.books = ["Dune"];
    profile.insights = {
      personality: ["Explorer", "Minimalist"],
      traits: [],
      genres: [],
      recommendations: {
        movies: [], books: [], music: [], travel: [], games: [], podcasts: [], courses: [],
      },
      generatedAt: new Date().toISOString(),
    };

    const { nodes } = buildTasteGraph(profile);
    expect(nodes.find((n) => n.id === "trait:Explorer")).toBeTruthy();
    expect(nodes.find((n) => n.id === "trait:Minimalist")).toBeTruthy();
  });
});
