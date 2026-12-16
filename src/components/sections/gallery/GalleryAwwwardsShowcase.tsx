"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  ensureGsapRegistered,
  MOTION_DURATIONS,
  MOTION_EASES,
} from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container, RevealText } from "@/components/ui";

interface CuratedFrame {
  readonly id: "a1" | "a2" | "a3" | "a4" | "a5" | "a6";
  readonly number: string;
  readonly src: string;
  readonly spanClass: string;
  readonly aspectClass: string;
  readonly parallaxDir: 1 | -1;
  readonly objectPosition?: string;
}

const CURATED_FRAMES: readonly CuratedFrame[] = [
  {
    id: "a1",
    number: "01",
    src: ZEP_MEDIA_BY_ID["img-037"].src,
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/10]",
    parallaxDir: -1,
    objectPosition: "50% 45%",
  },
  {
    id: "a2",
    number: "02",
    src: ZEP_MEDIA_BY_ID["img-108"].src,
    spanClass: "md:col-span-5 md:mt-14",
    aspectClass: "aspect-[4/3]",
    parallaxDir: 1,
    objectPosition: "50% 45%",
  },
  {
    id: "a3",
    number: "03",
    src: ZEP_MEDIA_BY_ID["img-103"].src,
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/3]",
    parallaxDir: -1,
    objectPosition: "50% 50%",
  },
  {
    id: "a4",
    number: "04",
    src: ZEP_MEDIA_BY_ID["img-014"].src,
    spanClass: "md:col-span-7 md:mt-10",
    aspectClass: "aspect-[4/3] sm:aspect-[16/10]",
    parallaxDir: 1,
    objectPosition: "50% 35%",
  },
  {
    id: "a5",
    number: "05",
    src: ZEP_MEDIA_BY_ID["img-080"].src,
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/10]",
    parallaxDir: -1,
    objectPosition: "50% 50%",
  },
  {
    id: "a6",
    number: "06",
    src: ZEP_MEDIA_BY_ID["img-019"].src,
    spanClass: "md:col-span-5 md:mt-12",
    aspectClass: "aspect-[4/3]",
    parallaxDir: 1,
    objectPosition: "50% 35%",
  },
];

/**
 * Editorial Awwwards-inspired gallery showcase featuring GSAP ScrollTrigger
 * curtain reveals, subtle scroll parallax, architectural matted frames,
 * and a full-screen lightbox viewer.
 */
export function GalleryAwwwardsShowcase() {
  const tCurated = useTranslations("gallery.curated");
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) {
      return;
    }

    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-awwwards-card]");

      cards.forEach((card) => {
        const mask = card.querySelector<HTMLElement>("[data-awwwards-mask]");
        const media = card.querySelector<HTMLElement>("[data-awwwards-media]");
        const meta = card.querySelector<HTMLElement>("[data-awwwards-meta]");

        if (mask && media) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          });

          tl.fromTo(
            mask,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: MOTION_DURATIONS.cinematic * 1.1,
              ease: MOTION_EASES.cinematic,
              clearProps: "clipPath",
            }
          ).fromTo(
            media,
            { scale: 1.14 },
            {
              scale: 1,
              duration: MOTION_DURATIONS.cinematic * 1.25,
              ease: MOTION_EASES.out,
              clearProps: "transform",
            },
            0
          );

          if (meta) {
            tl.fromTo(
              meta,
              { opacity: 0, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: MOTION_EASES.out,
                clearProps: "transform,opacity",
              },
              0.22
            );
          }
        }
      });

      // Subtle editorial parallax drift on desktop viewports
      if (window.matchMedia("(min-width: 1024px)").matches) {
        cards.forEach((card) => {
          const dir = Number(card.dataset.parallaxDir ?? 1);
          gsap.fromTo(
            card,
            { y: dir * 16 },
            {
              y: dir * -16,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + CURATED_FRAMES.length) % CURATED_FRAMES.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % CURATED_FRAMES.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      } else if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const activeFrame =
    lightboxIndex !== null ? CURATED_FRAMES[lightboxIndex] : null;

  return (
    <section
      ref={sectionRef}
      className="section-space border-t border-[var(--color-line)] bg-[var(--color-surface)]/45"
    >
      <Container>
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RevealText y={14}>
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-accent-ink)]"
                />
                <p className="text-eyebrow text-[var(--color-accent-ink)]">
                  {tCurated("eyebrow")}
                </p>
              </div>
            </RevealText>

            <RevealText delay={0.05} y={24}>
              <h2 className="text-h1 text-[var(--color-ink)]">
                {tCurated("title")}
              </h2>
            </RevealText>
          </div>

          <div className="lg:col-span-5">
            <RevealText delay={0.1} y={16}>
              <p className="text-sm leading-relaxed text-[var(--color-muted-ink)] sm:text-base">
                {tCurated("description")}
              </p>
            </RevealText>
          </div>
        </div>

        {/* Asymmetric Staggered Architectural Grid */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
          {CURATED_FRAMES.map((frame, idx) => {
            const title = tCurated(`items.${frame.id}.title`);
            const caption = tCurated(`items.${frame.id}.caption`);
            const tag = tCurated(`items.${frame.id}.tag`);

            return (
              <article
                key={frame.id}
                data-awwwards-card
                data-parallax-dir={frame.parallaxDir}
                className={cn("group relative", frame.spanClass)}
              >
                {/* Offset Architectural Accent Frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full border border-[var(--color-accent-ink)]/30 transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:translate-y-1 sm:-right-3.5 sm:-bottom-3.5"
                />

                {/* Matted Paper Frame */}
                <div className="relative border border-[var(--color-line)] bg-[var(--color-paper)] p-3 shadow-[0_24px_54px_-26px_rgba(32,33,31,0.22)] transition-colors duration-500 group-hover:border-[var(--color-accent-ink)]/55 sm:p-4">
                  {/* Corner registration marks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-[var(--color-accent-ink)]/55"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-[var(--color-accent-ink)]/55"
                  />

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    data-cursor="view"
                    aria-label={`${tCurated("inspectHint")}: ${title}`}
                    className={cn(
                      "relative block w-full overflow-hidden bg-[var(--color-surface)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
                      frame.aspectClass
                    )}
                  >
                    <div data-awwwards-mask className="relative h-full w-full">
                      <div data-awwwards-media className="relative h-full w-full">
                        <Image
                          src={frame.src}
                          alt={title}
                          fill
                          sizes="(max-width: 767px) 100vw, 55vw"
                          style={{
                            objectPosition: frame.objectPosition ?? "center",
                          }}
                          className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>

                    {/* Subtle Gradient Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20211F]/65 via-transparent to-[#20211F]/20 opacity-70 transition-opacity duration-500 group-hover:opacity-90"
                    />

                    {/* Top Index Pill & Inspect Trigger */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      <span className="border border-[#F4F1EA]/25 bg-[#20211F]/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F1EA] backdrop-blur-sm">
                        {`${tCurated("platePrefix")} ${frame.number}`}
                      </span>

                      <span className="inline-flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/30 bg-[#20211F]/80 text-[#F4F1EA] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                    </div>
                  </button>

                  {/* Editorial Plate Caption */}
                  <div
                    data-awwwards-meta
                    className="mt-4 flex flex-col gap-1.5 px-1 pb-1"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl leading-snug text-[var(--color-ink)]">
                        {title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent-ink)]">
                        {tag}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--color-muted-ink)] sm:text-sm">
                      {caption}
                    </p>

                    {/* Animated hairline accent on hover */}
                    <span
                      aria-hidden="true"
                      className="mt-2 block h-px w-10 bg-[var(--color-accent-ink)]/50 transition-all duration-500 ease-[var(--ease-out)] group-hover:w-24 group-hover:bg-[var(--color-accent-ink)]"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>

      {/* Full-Screen Editorial Lightbox */}
      {activeFrame ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tCurated(`items.${activeFrame.id}.title`)}
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-[#20211F]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={handleClose}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col border border-[#F4F1EA]/20 bg-[#20211F] p-3 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#F4F1EA]/15 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7A982]">
                  {`${tCurated("platePrefix")} ${activeFrame.number}`}
                </span>
                <span className="text-xs uppercase tracking-[0.14em] text-[#B9B1A3]">
                  {tCurated(`items.${activeFrame.id}.tag`)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label={tCurated("closeViewer")}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141513]">
              <Image
                src={activeFrame.src}
                alt={tCurated(`items.${activeFrame.id}.title`)}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl text-[#F4F1EA]">
                  {tCurated(`items.${activeFrame.id}.title`)}
                </h3>
                <p className="mt-1 text-sm text-[#B9B1A3]">
                  {tCurated(`items.${activeFrame.id}.caption`)}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={tCurated("previousPlate")}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={tCurated("nextPlate")}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
