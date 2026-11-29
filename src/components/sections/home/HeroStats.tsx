"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/ui";
import {
  formatHeroStatValue,
  getApprovedHeroStats,
  heroStatsConfig,
  type HeroStat,
} from "@/data/hero-stats.config";
import { useHeroStatsAnimation } from "@/hooks/useHeroStatsAnimation";
import { cn } from "@/lib/utils";

export interface HeroStatsProps {
  readonly variant?: "hero" | "mobileBand";
}

function getColumnGridClass(count: number): string {
  if (count === 1) {
    return "grid-cols-1";
  }
  if (count === 2) {
    return "grid-cols-2";
  }
  return "grid-cols-3";
}

function HeroStatsCard({
  stats,
  valueRefs,
  supportingText,
  resolveLabel,
  compact = false,
}: {
  readonly stats: readonly HeroStat[];
  readonly valueRefs: React.RefObject<(HTMLSpanElement | null)[]>;
  readonly supportingText: string;
  readonly resolveLabel: (stat: HeroStat) => string;
  readonly compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "text-white",
        compact ? "px-5 py-4" : "px-5 py-4 xl:px-6 xl:py-[22px]"
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "w-full border-t border-dotted border-white/30",
          compact ? "mb-3.5" : "mb-3.5 xl:mb-[18px]"
        )}
      />

      <ul
        className={cn(
          "grid items-start",
          getColumnGridClass(stats.length),
          compact ? "gap-3" : "gap-2.5 xl:gap-3.5"
        )}
      >
        {stats.map((stat, index) => {
          const finalNumberText = formatHeroStatValue(stat.value, stat.decimals);
          const label = resolveLabel(stat);

          return (
            <li key={stat.id} className="min-w-0">
              <span className="sr-only">
                {`${stat.maxDisplayValue} ${label}`}
              </span>

              <div
                aria-hidden="true"
                className="flex items-baseline whitespace-nowrap"
              >
                <span className="font-display inline-grid text-[clamp(26px,2.4vw,44px)] font-normal leading-none tracking-[-0.025em] text-white tabular-nums [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]">
                  <span className="invisible col-start-1 row-start-1 select-none">
                    {finalNumberText}
                  </span>
                  <span
                    ref={(el) => {
                      valueRefs.current[index] = el;
                    }}
                    className="col-start-1 row-start-1"
                  >
                    {finalNumberText}
                  </span>
                </span>
                {stat.suffix ? (
                  <span className="font-display ml-0.5 text-[clamp(24px,2.2vw,40px)] font-normal leading-none text-white/80 [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]">
                    {stat.suffix}
                  </span>
                ) : null}
              </div>

              <p className="mt-1.5 break-words text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-white/65 [text-shadow:0_1px_6px_rgba(0,0,0,0.5)] xl:text-[11px]">
                {label}
              </p>
            </li>
          );
        })}
      </ul>

      <p
        className={cn(
          "text-white/75 [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]",
          compact
            ? "mt-3.5 text-[12px] leading-[1.5]"
            : "mt-3.5 text-[12px] leading-[1.48] xl:mt-4 xl:text-[13px] xl:leading-[1.5]"
        )}
      >
        {supportingText}
      </p>
    </div>
  );
}

/**
 * Self-contained hero highlight panel presenting verified ZEP Construction metrics
 * with GSAP ScrollTrigger count-up animations in both English and Marathi.
 */
export function HeroStats({ variant = "hero" }: HeroStatsProps) {
  const locale = useLocale();
  const tHeroStats = useTranslations("home.heroStats");
  const rootRef = useRef<HTMLElement | null>(null);
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const approvedStats = getApprovedHeroStats(heroStatsConfig);
  const isHeroOverlay = variant === "hero";

  useHeroStatsAnimation({
    rootRef,
    valueRefs,
    stats: approvedStats,
    locale,
    mediaQuery: isHeroOverlay ? "(min-width: 1024px)" : "(max-width: 1023px)",
    initialDelay: isHeroOverlay ? 0.25 : 0,
  });

  if (approvedStats.length === 0) {
    return null;
  }

  const supportingText = tHeroStats(heroStatsConfig.supportingTextKey);
  const resolveLabel = (stat: HeroStat) => tHeroStats(stat.labelKey);

  if (!isHeroOverlay) {
    return (
      <section
        ref={rootRef}
        aria-label={tHeroStats("regionLabel")}
        className="border-t border-[#D5A15F]/20 bg-[#20211F] px-5 py-6 sm:px-8 lg:hidden"
      >
        <HeroStatsCard
          stats={approvedStats}
          valueRefs={valueRefs}
          supportingText={supportingText}
          resolveLabel={resolveLabel}
          compact
        />
      </section>
    );
  }

  return (
    <aside
      ref={rootRef}
      aria-label={tHeroStats("regionLabel")}
      className="pointer-events-none absolute inset-x-0 top-[calc(var(--header-height)+1.25rem)] z-10 hidden lg:block"
    >
      <Container>
        <div className="pointer-events-auto ml-auto w-full lg:w-[288px] xl:w-[373px]">
          <HeroStatsCard
            stats={approvedStats}
            valueRefs={valueRefs}
            supportingText={supportingText}
            resolveLabel={resolveLabel}
          />
        </div>
      </Container>
    </aside>
  );
}
