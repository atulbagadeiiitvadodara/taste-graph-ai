import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { AIInsights } from "@/lib/types";

export function PersonalityPanel({ insights }: { insights: AIInsights }) {
  return (
    <Card>
      <CardContent className="pt-5">
        <CardTitle className="mb-3">Your personality</CardTitle>
        <div className="mb-4 flex flex-wrap gap-2">
          {insights.personality.map((trait) => (
            <Badge key={trait} tone="purple">
              {trait}
            </Badge>
          ))}
        </div>
        {insights.traits.length > 0 && (
          <>
            <p className="mb-2 text-xs text-[var(--color-text-muted)]">Traits</p>
            <div className="flex flex-wrap gap-1.5">
              {insights.traits.map((trait) => (
                <Badge key={trait} tone="neutral">
                  {trait}
                </Badge>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
