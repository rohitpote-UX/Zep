"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Building2, HardHat, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { METRIC_KEY_BY_ID } from "@/i18n/mappings";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { VerifiedMetric } from "@/lib/api/types";
import { ensureGsapRegistered } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container, Divider } from "@/components/ui";

const METRIC_STYLES = [
  {
    tile: "bg-[var(--color-terracotta-tint)] border-[var(--color-terracotta)]/30",
    ink: "text-[var(--color-terracotta-ink)]",
    Icon: Building2,
  },
  {
    tile: "bg-[var(--color-sage-tint)] border-[var(--color-basalt-green)]/30",
    ink: "text-[var(--color-basalt-green)]",
    Icon: Award,
  },
  {
    tile: "bg-[var(--color-marigold-tint)] border-[var(--color-marigold)]/45",
    ink: "text-[#7A5205]",
    Icon: Users,
  },
  {
    tile: "bg-[var(--color-dusk-tint)] border-[var(--color-dusk)]/30",
    ink: "text-[var(--color-dusk)]",
    Icon: HardHat,
  },
] as const;

function VerifiedCounter({
  metric,
  index,
}: {
  readonly metric: VerifiedMetric;
  readonly index: number;
}) {
  const tAch = useTranslations("home.achievements");
  const prefersReducedMotion = useReducedMotion();
  const target = metric.numericValue ?? 0;
  const [displayCount, setDisplayCount] = useState<number>(target);
  const elRef = useRef<HTMLDivElement | null>(null);
  const metricKey = METRIC_KEY_BY_ID[metric.id];
  const resolvedLabel = metricKey ? tAch(`labels.${metricKey}`) : metric.label;

  useEffect(() => {
    const el = elRef.current;
    if (
      !el ||
      !metric.verified ||
      typeof metric.numericValue !== "number" ||
      prefersReducedMotion
    ) {
      return;
    }

    const gsap = ensureGsapRegistered();
    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      gsap.to(counter, {
        value: target,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
        onUpdate: () => {
          setDisplayCount(Math.round(counter.value));
        },
      });
    }, elRef);

    return () => {
      ctx.revert();
    };
  }, [metric.numericValue, metric.verified, prefersReducedMotion, target]);

  const style = METRIC_STYLES[index % METRIC_STYLES.length] ?? METRIC_STYLES[0];
  const MetricIcon = style.Icon;

  return (
    <div ref={elRef} className={cn("border p-6", style.tile)}>
      <div className="mb-3 flex items-center justify-between">
        <MetricIcon aria-hidden="true" className={cn("h-5 w-5", style.ink)} strokeWidth={1.75} />
      </div>
      <p className={cn("font-display text-5xl tracking-[-0.03em] sm:text-6xl", style.ink)}>
        {metric.verified && typeof metric.numericValue === "number"
          ? `${displayCount}${metric.suffix ?? ""}`
          : metric.displayValue}
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20211F]">
        {resolvedLabel}
      </p>
    </div>
  );
}

export interface AchievementsSectionProps {
  readonly metrics: readonly VerifiedMetric[];
}

export function AchievementsSection({ metrics }: AchievementsSectionProps) {
  const verifiedMetrics = metrics.filter((item) => item.verified);

  // Nothing is shown to customers until real, verified figures exist.
  if (verifiedMetrics.length === 0) {
    return null;
  }

  return (
    <section className="pb-[var(--section-space)]">
      <Container>
        <Divider className="mb-12" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {verifiedMetrics.map((metric, idx) => (
            <VerifiedCounter key={metric.id} metric={metric} index={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
}
