"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { METRIC_KEY_BY_ID } from "@/i18n/mappings";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { VerifiedMetric } from "@/lib/api/types";
import { ensureGsapRegistered } from "@/lib/motion";
import { Container, Divider, RevealText } from "@/components/ui";

function VerifiedCounter({ metric }: { readonly metric: VerifiedMetric }) {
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

  return (
    <div ref={elRef} className="border-t border-[var(--color-line)] pt-6">
      <p className="font-display text-5xl tracking-[-0.03em] text-[var(--color-ink)] sm:text-6xl">
        {metric.verified && typeof metric.numericValue === "number"
          ? `${displayCount}${metric.suffix ?? ""}`
          : metric.displayValue}
      </p>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted-ink)]">
        {resolvedLabel}
      </p>
    </div>
  );
}

export interface AchievementsSectionProps {
  readonly metrics: readonly VerifiedMetric[];
}

export function AchievementsSection({ metrics }: AchievementsSectionProps) {
  const tAch = useTranslations("home.achievements");
  const verifiedMetrics = metrics.filter((item) => item.verified);

  if (verifiedMetrics.length === 0) {
    return (
      <section className="pb-[var(--section-space)]">
        <Container>
          <Divider className="mb-12" />
          <div className="grid grid-cols-1 gap-6 bg-[var(--color-surface)] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <RevealText y={14}>
                <p className="text-eyebrow mb-2 text-[var(--color-accent-ink)]">
                  {tAch("eyebrow")}
                </p>
                <h2 className="text-h3 text-[var(--color-ink)]">
                  {tAch("heading")}
                </h2>
              </RevealText>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm text-[var(--color-muted-ink)]">
                {tAch("emptyDescription")}
              </p>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="pb-[var(--section-space)]">
      <Container>
        <Divider className="mb-12" />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {verifiedMetrics.map((metric) => (
            <VerifiedCounter key={metric.id} metric={metric} />
          ))}
        </div>
      </Container>
    </section>
  );
}
