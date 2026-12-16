"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { PROCESS_KEY_BY_ID } from "@/i18n/mappings";
import { SITE_CONTENT } from "@/data/site-content";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import type { ZepLocale } from "@/data/zep";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, MOTION_DURATIONS, MOTION_EASES } from "@/lib/motion";
import { Container, SectionHeading } from "@/components/ui";

export interface ApproachSectionProps {
  readonly locale?: ZepLocale;
}

const STAGE_PHOTOS = {
  "approach-01": { media: ZEP_MEDIA_BY_ID["img-072"], altKey: "altByAssetId.img-072" },
  "approach-02": { media: ZEP_MEDIA_BY_ID["img-045"], altKey: "altByAssetId.img-045" },
  "approach-03": { media: ZEP_MEDIA_BY_ID["img-029"], altKey: "altByAssetId.img-029" },
  "approach-04": { media: ZEP_MEDIA_BY_ID["img-080"], altKey: "altByAssetId.img-080" },
  "approach-05": { media: ZEP_MEDIA_BY_ID["img-108"], altKey: "altByAssetId.img-108" },
} as const;

export function ApproachSection(_props: ApproachSectionProps) {
  void _props;
  const prefersReducedMotion = useReducedMotion();
  const tProcess = useTranslations("process");
  const tMedia = useTranslations("media");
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
      className="section-space border-y border-[var(--color-basalt-green)]/15 bg-[var(--color-sage-tint)] text-[#20211F]"
    >
      <Container>
        <SectionHeading
          eyebrow={tProcess("section.eyebrow")}
          title={tProcess("section.title")}
          description={tProcess("section.description")}
          alignment="split"
        />

        {/* Desktop Horizontal Visual Build Timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div className="relative mb-8 h-[3px] w-full bg-[var(--color-basalt-green)]/15">
            <div
              ref={trackLineRef}
              style={{ background: "var(--gradient-warm)" }}
              className="h-full w-full origin-left"
            />
          </div>

          <div className="grid grid-cols-5 gap-5 xl:gap-6">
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
              const photoEntry =
                STAGE_PHOTOS[stage.id as keyof typeof STAGE_PHOTOS];

              return (
                <div
                  key={stage.id}
                  data-approach-stage
                  className="group relative flex flex-col pt-2"
                >
                  <span
                    aria-hidden="true"
                    className="mb-4 inline-flex h-3.5 w-3.5 -translate-y-10 rounded-full border-2 border-[var(--color-terracotta)] bg-[var(--color-marigold)]"
                  />

                  <span className="font-display text-4xl leading-none text-[var(--color-terracotta-ink)] xl:text-5xl">
                    {stage.step}
                  </span>

                  {photoEntry ? (
                    <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden border border-[var(--color-basalt-green)]/20 bg-[var(--color-paper)] transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out)] group-hover:-translate-y-1.5 group-hover:border-[var(--color-terracotta)] group-hover:shadow-[0_18px_34px_-18px_rgba(154,68,36,0.55)]">
                      <Image
                        src={photoEntry.media.src}
                        alt={tMedia(photoEntry.altKey)}
                        fill
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={photoEntry.media.blurDataURL}
                        sizes="18vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105"
                      />
                    </div>
                  ) : null}

                  <h3 className="mt-4 font-display text-2xl leading-tight tracking-[-0.015em] text-[#20211F] xl:text-[1.65rem]">
                    {stageTitle}
                  </h3>
                  <p className="mt-2.5 text-sm font-semibold text-[#20211F]">
                    {stageDescription}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#464842] xl:text-sm">
                    {stageDetail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Photo Timeline */}
        <div className="mt-12 border-l-2 border-[var(--color-terracotta)]/45 pl-6 lg:hidden">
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
              const photoEntry =
                STAGE_PHOTOS[stage.id as keyof typeof STAGE_PHOTOS];

              return (
                <div key={stage.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -left-[31px] h-3 w-3 rounded-full border-2 border-[var(--color-terracotta-ink)] bg-[var(--color-marigold)]"
                  />
                  <span className="font-display text-3xl leading-none text-[var(--color-terracotta-ink)]">
                    {stage.step}
                  </span>

                  {photoEntry ? (
                    <div className="relative mt-3 aspect-[16/10] w-full max-w-md overflow-hidden border border-[var(--color-basalt-green)]/20 bg-[var(--color-paper)]">
                      <Image
                        src={photoEntry.media.src}
                        alt={tMedia(photoEntry.altKey)}
                        fill
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={photoEntry.media.blurDataURL}
                        sizes="(max-width: 639px) 85vw, 420px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}

                  <h3 className="text-h3 mt-3 text-[#20211F]">
                    {stageTitle}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#20211F]">
                    {stageDescription}
                  </p>
                  <p className="mt-1.5 text-sm text-[#464842]">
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
