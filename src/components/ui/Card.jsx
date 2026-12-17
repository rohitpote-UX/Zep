import { cn } from "@/lib/utils";

const CARD_VARIANTS = {
  elevated:
    "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-line)]",
  outlined:
    "bg-transparent text-[var(--color-ink)] border border-[var(--color-line)]",
  minimal: "bg-transparent text-[var(--color-ink)]",
  dark: "bg-[#20211F] text-[#F4F1EA] border border-[rgba(244,241,234,0.16)]",
};

const CARD_TONES = {
  default: "",
  terracotta:
    "bg-[var(--color-terracotta-tint)] text-[#20211F] border border-[var(--color-terracotta)]/25",
  sage: "bg-[var(--color-sage-tint)] text-[#20211F] border border-[var(--color-basalt-green)]/25",
  marigold:
    "bg-[var(--color-marigold-tint)] text-[#20211F] border border-[var(--color-marigold)]/35",
  dusk: "bg-[var(--color-dusk-tint)] text-[#20211F] border border-[var(--color-dusk)]/25",
};

const CARD_PADDING = {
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
}) {
  return (
    <div
      data-theme={variant === "dark" && tone === "default" ? "dark" : undefined}
      className={cn(
        "transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out)]",
        tone !== "default" ? CARD_TONES[tone] : CARD_VARIANTS[variant],
        CARD_PADDING[padding],
        className,
      )}
    >
      {children}
    </div>
  );
}
