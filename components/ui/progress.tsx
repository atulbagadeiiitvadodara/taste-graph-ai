import { cn } from "@/lib/utils";

export function Progress({
  value,
  max,
  className,
}: {
  value: number;
  max: number;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-1.5", className)}>
      {Array.from({ length: max }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "h-1 flex-1 rounded-full",
            index < value ? "bg-[var(--color-brand)]" : "bg-[var(--color-border)]",
          )}
        />
      ))}
    </div>
  );
}
