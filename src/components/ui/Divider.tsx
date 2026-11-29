import { cn } from "@/lib/utils";

export interface DividerProps {
  readonly orientation?: "horizontal" | "vertical";
  readonly label?: string;
  readonly className?: string;
}

export function Divider({
  orientation = "horizontal",
  label,
  className,
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn("h-full w-px bg-[var(--color-line)]", className)}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={cn("flex items-center gap-4", className)}
      >
        <span className="h-px flex-1 bg-[var(--color-line)]" />
        <span className="text-eyebrow text-[var(--color-muted-ink)]">
          {label}
        </span>
        <span className="h-px flex-1 bg-[var(--color-line)]" />
      </div>
    );
  }

  return (
    <hr
      className={cn(
        "h-px w-full border-0 bg-[var(--color-line)]",
        className
      )}
    />
  );
}
