import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "accent" | "stone" | "outline";
export type BadgeTone =
  | "neutral"
  | "terracotta"
  | "green"
  | "marigold"
  | "dusk";

export interface BadgeProps {
  readonly children: ReactNode;
  readonly variant?: BadgeVariant;
  readonly tone?: BadgeTone;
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

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral:
    "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-line)]",
  terracotta:
    "bg-[var(--color-terracotta-tint)] text-[#7D351A] border border-[var(--color-terracotta)]/40",
  green:
    "bg-[var(--color-basalt-green)] text-[#F4F1EA] border border-[var(--color-basalt-green)]",
  marigold:
    "bg-[var(--color-marigold)] text-[#20211F] border border-[#C4891E]",
  dusk:
    "bg-[var(--color-dusk)] text-[#F4F1EA] border border-[var(--color-dusk)]",
};

export function Badge({
  children,
  variant = "default",
  tone,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em]",
        tone ? TONE_CLASSES[tone] : BADGE_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
