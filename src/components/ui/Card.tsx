import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "elevated" | "outlined" | "minimal" | "dark";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps {
  readonly children: ReactNode;
  readonly variant?: CardVariant;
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

const CARD_PADDING: Record<CardPadding, string> = {
  none: "",
  sm: "p-5 sm:p-6",
  md: "p-6 sm:p-8",
  lg: "p-8 sm:p-10",
};

export function Card({
  children,
  variant = "outlined",
  padding = "md",
  className,
}: CardProps) {
  return (
    <div
      data-theme={variant === "dark" ? "dark" : undefined}
      className={cn(
        "transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out)]",
        CARD_VARIANTS[variant],
        CARD_PADDING[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
