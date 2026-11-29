"use client";

import { useTranslations } from "next-intl";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface BackToTopProps {
  readonly className?: string;
}

export function BackToTop({ className }: BackToTopProps) {
  const prefersReducedMotion = useReducedMotion();
  const tFooter = useTranslations("footer");
  const tAcc = useTranslations("accessibility");

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      data-cursor="button"
      aria-label={tAcc("backToTop")}
      className={cn(
        "group inline-flex min-h-11 items-center gap-3 border border-[var(--color-line)] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-ink)]",
        className
      )}
    >
      <span>{tFooter("backToTop")}</span>
      <ArrowUp
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5"
        strokeWidth={1.5}
      />
    </button>
  );
}
