"use client";

import { useRef } from "react";
import { Award, Building2, Star } from "lucide-react";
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

const TILE_TONE_CLASSES = [
  "bg-[var(--color-terracotta-tint)] border-[var(--color-terracotta)]/30",
  "bg-[var(--color-sage-tint)] border-[var(--color-basalt-green)]/30",
  "bg-[var(--color-marigold-tint)] border-[var(--color-marigold)]/40",
] as const;

function StatIcon({ id, darkSurface }: { readonly id: HeroStat["id"]; readonly darkSurface: boolean }) {
  const iconClass = cn(
    "h-4 w-4 shrink-0",
    darkSurface
      ? "text-[var(--color-marigold)]"
      : id === "experience"
        ? "text-[var(--color-terracotta-ink)]"
        : id === "projects"
          ? "text-[var(--color-basalt-green)]"
          : "text-[var(--color-marigold-ink)]"
  );

  if (id === "experience") return <Award aria-hidden="true" className={iconClass} strokeWidth={1.75} />;
  if (id === "projects") return <Building2 aria-hidden="true" className={iconClass} strokeWidth={1.75} />;
  return <Star aria-hidden="true" className={iconClass} strokeWidth={1.75} />;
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
  if (compact) {
    return (
      <div className="space-y-4">
        <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {stats.map((stat, index) => {
            const finalNumberText = formatHeroStatValue(stat.value, stat.decimals);
            const label = resolveLabel(stat);
            const tileTone = TILE_TONE_CLASSES[index % TILE_TONE_CLASSES.length];
            const numeralColor =
              index === 0
                ? "text-[var(--color-terracotta-ink)]"
                : index === 1
                  ? "text-[var(--color-basalt-green)]"
                  : "text-[#7A5205]";

            return (
              <li
                key={stat.id}
                className={cn("min-w-0 border p-3 sm:p-4", tileTone)}
              >
                <span className="sr-only">
                  {`${stat.maxDisplayValue} ${label}`}
                </span>

                <div className="mb-1.5 flex items-center justify-between gap-1">
                  <StatIcon id={stat.id} darkSurface={false} />
                </div>

                <div
                  aria-hidden="true"
                  className="flex items-baseline whitespace-nowrap"
                >
                  <span
                    className={cn(
                      "font-display inline-grid text-[clamp(24px,6vw,34px)] font-normal leading-none tracking-[-0.025em] tabular-nums",
                      numeralColor
                    )}
                  >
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
                    <span
                      className={cn(
                        "font-display ml-0.5 text-[clamp(20px,5vw,30px)] font-normal leading-none",
                        numeralColor
                      )}
                    >
                      {stat.suffix}
                    </span>
                  ) : null}
                </div>

                <p className="mt-1.5 break-words text-[10px] font-semibold uppercase leading-[1.35] tracking-[0.08em] text-[#20211F] sm:text-[11px]">
                  {label}
                </p>
              </li>
            );
          })}
        </ul>

        <p className="text-xs leading-[1.55] text-[var(--color-muted-ink)]">
          {supportingText}
        </p>
      </div>
    );
  }

  return (
    <div className="border border-[rgba(244,241,234,0.2)] bg-[#20211F]/72 px-5 py-4 text-[#F4F1EA] backdrop-blur-md xl:px-6 xl:py-[22px]">
      <div
        aria-hidden="true"
        className="mb-3.5 w-full border-t border-dotted border-[var(--color-marigold)]/55 xl:mb-[18px]"
      />

      <ul
        className={cn(
          "grid items-start gap-2.5 xl:gap-3.5",
          getColumnGridClass(stats.length)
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

              <div className="mb-1 flex items-center gap-1.5">
                <StatIcon id={stat.id} darkSurface />
              </div>

              <div
                aria-hidden="true"
                className="flex items-baseline whitespace-nowrap"
              >
                <span className="font-display inline-grid text-[clamp(28px,2.5vw,44px)] font-normal leading-none tracking-[-0.025em] text-[#F4F1EA] tabular-nums">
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
                  <span className="font-display ml-0.5 text-[clamp(24px,2.2vw,38px)] font-normal leading-none text-[var(--color-marigold)]">
                    {stat.suffix}
                  </span>
                ) : null}
              </div>

              <p className="mt-1.5 break-words text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.11em] text-[#E6E9F4] xl:text-[11px]">
                {label}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-3.5 text-[12px] leading-[1.5] text-[#D5DBF0] xl:mt-4 xl:text-[13px]">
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
        className="border-b border-[var(--color-line)] bg-[var(--color-paper)] px-5 py-6 sm:px-8 lg:hidden"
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
