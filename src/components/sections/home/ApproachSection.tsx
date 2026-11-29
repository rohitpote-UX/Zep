"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { PROCESS_KEY_BY_ID } from "@/i18n/mappings";
import { SITE_CONTENT } from "@/data/site-content";
import type { ZepLocale } from "@/data/zep";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, MOTION_DURATIONS, MOTION_EASES } from "@/lib/motion";
import { Container, SectionHeading } from "@/components/ui";

export interface ApproachSectionProps {
  readonly locale?: ZepLocale;
}

export function ApproachSection(_props: ApproachSectionProps) {
  void _props;
  const prefersReducedMotion = useReducedMotion();
  const tProcess = useTranslations("process");
  const containerRef = useRef<HTMLElement | null>(null);
  const trackLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const line = trackLineRef.current;
    const section = containerRef.current;
    if (!line || !section || prefersReducedMotion) {
      return;
    }

    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: MOTION_DURATIONS.cinematic,
          ease: MOTION_EASES.out,
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      const stages = section.querySelectorAll("[data-approach-stage]");
      gsap.from(stages, {
        y: 22,
        opacity: 0,
        duration: MOTION_DURATIONS.reveal,
        stagger: 0.1,
        ease: MOTION_EASES.out,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={containerRef}
      className="section-space bg-[var(--color-surface)]/45"
    >
      <Container>
        <SectionHeading
          eyebrow={tProcess("section.eyebrow")}
          title={tProcess("section.title")}
          description={tProcess("section.description")}
          alignment="split"
        />

        {/* Desktop Horizontal Timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div className="relative mb-8 h-px w-full bg-[var(--color-line)]">
            <div
              ref={trackLineRef}
              className="h-full w-full origin-left bg-[var(--color-accent)]"
            />
          </div>

          <div className="grid grid-cols-5 gap-6 xl:gap-8">
            {SITE_CONTENT.approachStages.map((stage) => {
              const stageKey = PROCESS_KEY_BY_ID[stage.id];
              const stageTitle = stageKey
                ? tProcess(`stages.${stageKey}.title`)
                : stage.title;
              const stageDescription = stageKey
                ? tProcess(`stages.${stageKey}.description`)
                : stage.description;
              const stageDetail = stageKey
                ? tProcess(`stages.${stageKey}.detail`)
                : stage.detail;

              return (
                <div
                  key={stage.id}
                  data-approach-stage
                  className="relative flex flex-col pt-2"
                >
                  <span
                    aria-hidden="true"
                    className="mb-5 inline-flex h-3 w-3 -translate-y-10 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-paper)]"
                  />
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--color-accent-ink)]">
                    {stage.step}
                  </span>
                  <h3 className="mt-2 font-display text-2xl leading-tight tracking-[-0.015em] text-[var(--color-ink)] xl:text-[1.75rem]">
                    {stageTitle}
                  </h3>
                  <p className="mt-3 text-sm font-medium text-[var(--color-ink)]">
                    {stageDescription}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted-ink)]">
                    {stageDetail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="mt-12 border-l border-[var(--color-line)] pl-6 lg:hidden">
          <div className="space-y-10">
            {SITE_CONTENT.approachStages.map((stage) => {
              const stageKey = PROCESS_KEY_BY_ID[stage.id];
              const stageTitle = stageKey
                ? tProcess(`stages.${stageKey}.title`)
                : stage.title;
              const stageDescription = stageKey
                ? tProcess(`stages.${stageKey}.description`)
                : stage.description;
              const stageDetail = stageKey
                ? tProcess(`stages.${stageKey}.detail`)
                : stage.detail;

              return (
                <div key={stage.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[30px] h-2.5 w-2.5 rounded-full border border-[var(--color-accent)] bg-[var(--color-paper)]"
                  />
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--color-accent-ink)]">
                    {stage.step}
                  </span>
                  <h3 className="text-h3 mt-1 text-[var(--color-ink)]">
                    {stageTitle}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[var(--color-ink)]">
                    {stageDescription}
                  </p>
                  <p className="mt-2 text-sm text-[var(--color-muted-ink)]">
                    {stageDetail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
