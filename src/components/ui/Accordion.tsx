"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASES } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly content: ReactNode;
}

export interface AccordionProps {
  readonly items: readonly AccordionItem[];
  readonly allowMultiple?: boolean;
  readonly defaultOpenIds?: readonly string[];
  readonly className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<readonly string[]>(defaultOpenIds);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div
      className={cn(
        "divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]",
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `zep-accordion-trigger-${item.id}`;
        const panelId = `zep-accordion-panel-${item.id}`;

        return (
          <div key={item.id} className="py-5 sm:py-6">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                data-cursor="button"
                className="flex w-full items-center justify-between gap-6 text-left transition-colors hover:text-[var(--color-accent-ink)]"
              >
                <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                  {item.subtitle ? (
                    <span className="text-eyebrow text-[var(--color-muted-ink)]">
                      {item.subtitle}
                    </span>
                  ) : null}
                  <span className="font-display text-2xl tracking-[-0.015em] text-[var(--color-ink)] sm:text-3xl">
                    {item.title}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--color-line)] text-[var(--color-ink)] transition-colors"
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, height: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, height: "auto" }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.35,
                    ease: MOTION_EASES.framerOut,
                  }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 pr-10 text-[var(--color-muted-ink)]">
                    {item.content}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
