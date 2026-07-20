import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { AIInsights } from "@/lib/types";

const LABELS: Record<keyof AIInsights["recommendations"], string> = {
  movies: "Movies",
  books: "Books",
  music: "Music",
  travel: "Travel",
  games: "Games",
  podcasts: "Podcasts",
  courses: "Courses",
};

export function RecommendationsPanel({ insights }: { insights: AIInsights }) {
  const groups = Object.entries(insights.recommendations) as [
    keyof AIInsights["recommendations"],
    string[],
  ][];
  const nonEmptyGroups = groups.filter(([, values]) => values.length > 0);

  return (
    <Card>
      <CardContent className="pt-5">
        <CardTitle className="mb-3">Recommended for you</CardTitle>
        <div className="flex h-[300px] flex-col gap-3 overflow-y-auto overflow-x-hidden pr-1">
          {nonEmptyGroups.map(([key, values]) => (
            <div key={key}>
              <p className="mb-1.5 text-xs text-[var(--color-text-muted)]">{LABELS[key]}</p>
              <ul className="flex flex-col gap-1">
                {values.map((value) => (
                  <li
                    key={value}
                    className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-2 text-sm"
                  >
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
