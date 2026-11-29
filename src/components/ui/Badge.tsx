import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "accent" | "stone" | "outline";

export interface BadgeProps {
  readonly children: ReactNode;
  readonly variant?: BadgeVariant;
  readonly className?: string;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  default:
    "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-line)]",
  accent:
    "bg-[#C4A57B] text-[#20211F] border border-[#997C59]",
  stone:
    "bg-[var(--color-stone)]/35 text-[var(--color-ink)] border border-[var(--color-stone)]/60",
  outline:
    "bg-transparent text-[var(--color-muted-ink)] border border-[var(--color-line)]",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em]",
        BADGE_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
