import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface MarqueeItem {
  readonly id?: string;
  readonly label: string;
  readonly meta?: string;
}

export interface MarqueeProps {
  readonly items: readonly (string | MarqueeItem)[];
  readonly speed?: number;
  readonly direction?: "left" | "right";
  readonly pauseOnHover?: boolean;
  readonly separator?: ReactNode;
  readonly className?: string;
}

function renderItem(item: string | MarqueeItem, index: number) {
  if (typeof item === "string") {
    return (
      <span key={`${item}-${index}`} className="inline-flex items-baseline gap-3">
        <span>{item}</span>
      </span>
    );
  }
  return (
    <span
      key={item.id ?? `${item.label}-${index}`}
      className="inline-flex items-baseline gap-3"
    >
      <span>{item.label}</span>
      {item.meta ? (
        <span className="font-body text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted-ink)]">
          {item.meta}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Pure CSS GPU-composited marquee ticker that stops cleanly under
 * prefers-reduced-motion without main-thread RAF overhead.
 */
export function Marquee({
  items,
  speed = 32,
  direction = "left",
  pauseOnHover = true,
  separator = "—",
  className,
}: MarqueeProps) {
  if (items.length === 0) {
    return null;
  }

  const animationName =
    direction === "right" ? "zep-marquee-right" : "zep-marquee-left";

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden border-y border-[var(--color-line)] py-4 select-none",
        className
      )}
    >
      {/* Reduced-motion accessible static layout */}
      <div className="hidden flex-wrap items-center justify-center gap-x-8 gap-y-2 px-[var(--page-gutter)] motion-reduce:flex">
        {items.map((item, idx) => (
          <div
            key={`static-${idx}`}
            className="font-display text-2xl tracking-[-0.02em] text-[var(--color-ink)]"
          >
            {renderItem(item, idx)}
          </div>
        ))}
      </div>

      {/* Motion track */}
      <div
        className={cn(
          "flex w-max motion-reduce:hidden",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animation: `${animationName} ${speed}s linear infinite`,
        }}
      >
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {items.map((item, idx) => (
              <div
                key={`track-${copyIndex}-${idx}`}
                className="flex items-center gap-8 font-display text-2xl tracking-[-0.02em] text-[var(--color-ink)] sm:text-3xl"
              >
                {renderItem(item, idx)}
                <span
                  aria-hidden="true"
                  className="text-base text-[var(--color-accent)]"
                >
                  {separator}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
