import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "elevated" | "outlined" | "minimal" | "dark";
export type CardTone = "default" | "terracotta" | "sage" | "marigold" | "dusk";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps {
  readonly children: ReactNode;
  readonly variant?: CardVariant;
  readonly tone?: CardTone;
  readonly padding?: CardPadding;
  readonly className?: string;
}

const CARD_VARIANTS: Record<CardVariant, string> = {
  elevated:
    "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-line)]",
  outlined:
    "bg-transparent text-[var(--color-ink)] border border-[var(--color-line)]",
  minimal: "bg-transparent text-[var(--color-ink)]",
  dark: "bg-[#20211F] text-[#F4F1EA] border border-[rgba(244,241,234,0.16)]",
};

const CARD_TONES: Record<CardTone, string> = {
  default: "",
  terracotta:
    "bg-[var(--color-terracotta-tint)] text-[#20211F] border border-[var(--color-terracotta)]/25",
  sage:
    "bg-[var(--color-sage-tint)] text-[#20211F] border border-[var(--color-basalt-green)]/25",
  marigold:
    "bg-[var(--color-marigold-tint)] text-[#20211F] border border-[var(--color-marigold)]/35",
  dusk:
    "bg-[var(--color-dusk-tint)] text-[#20211F] border border-[var(--color-dusk)]/25",
};

const CARD_PADDING: Record<CardPadding, string> = {
  none: "",
  sm: "p-5 sm:p-6",
  md: "p-6 sm:p-8",
  lg: "p-8 sm:p-10",
};

export function Card({
  children,
  variant = "outlined",
  tone = "default",
  padding = "md",
  className,
}: CardProps) {
  return (
    <div
      data-theme={variant === "dark" && tone === "default" ? "dark" : undefined}
      className={cn(
        "transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out)]",
        tone !== "default" ? CARD_TONES[tone] : CARD_VARIANTS[variant],
        CARD_PADDING[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
