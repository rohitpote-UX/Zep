"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { getImageProps } from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_ROUTES } from "@/lib/constants";
import { ensureGsapRegistered, MOTION_DURATIONS, MOTION_EASES } from "@/lib/motion";
import { Button, Container } from "@/components/ui";
import { HeroStats } from "@/components/sections/home/HeroStats";

export interface HeroSectionProps {
  readonly eyebrow: string;
  readonly headlineLine1: string;
  readonly headlineLine2?: string;
  readonly description: string;
  readonly primaryCta: string;
  readonly secondaryCta?: string;
  readonly secondaryHref?: string;
  readonly desktopImageSrc: string;
  readonly desktopImageAlt: string;
  readonly mobileImageSrc: string;
  readonly mobileImageAlt: string;
  readonly mobileFallbackSrc?: string;
  readonly desktopVideoSrc?: string | null;
  readonly caption: string;
}

export function HeroSection({
  eyebrow,
  headlineLine1,
  headlineLine2,
  description,
  primaryCta,
  secondaryCta = "Explore Our Services",
  secondaryHref = SITE_ROUTES.services,
  desktopImageSrc,
  desktopImageAlt,
  mobileImageSrc,
  mobileImageAlt,
  mobileFallbackSrc = "/images/hero/zep-hero-mobile.jpg",
  desktopVideoSrc,
  caption,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const tHero = useTranslations("home.hero");
  const tAcc = useTranslations("accessibility");

  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

  const {
    props: { srcSet: desktopSrcSet, src: desktopResolvedSrc },
  } = getImageProps({
    src: desktopImageSrc,
    alt: desktopImageAlt,
    fill: true,
    sizes: "100vw",
    quality: 95,
  });

  const [mobileErroredSrc, setMobileErroredSrc] = useState<string | null>(null);
  const activeMobileSrc =
    mobileErroredSrc === mobileImageSrc &&
    mobileFallbackSrc &&
    mobileFallbackSrc !== mobileImageSrc
      ? mobileFallbackSrc
      : mobileImageSrc;

  const {
    props: { ...mobileImgProps },
  } = getImageProps({
    src: activeMobileSrc,
    alt: mobileImageAlt,
    fill: true,
    priority: true,
    sizes: "100vw",
    quality: 95,
  });

  useEffect(() => {
    const media = mediaWrapRef.current;
    const headline = headlineRef.current;
    if (!media || !headline || prefersReducedMotion) {
      return;
    }

    // Keep mobile LCP immediate without blocking hero scale/opacity transitions
    if (window.matchMedia("(max-width: 639px)").matches) {
      return;
    }

    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { scale: 1.05 },
        {
          scale: 1,
          duration: MOTION_DURATIONS.cinematic * 1.3,
          ease: MOTION_EASES.out,
          clearProps: "transform",
        }
      );

      const lines = headline.querySelectorAll("[data-hero-animate]");
      gsap.from(lines, {
        y: 22,
        duration: MOTION_DURATIONS.reveal,
        stagger: 0.08,
        ease: MOTION_EASES.out,
        clearProps: "transform",
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden bg-[#20211F] pt-[var(--header-height)] text-[#F4F1EA]"
    >
      <div
        ref={mediaWrapRef}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        {desktopVideoSrc && !prefersReducedMotion ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={desktopImageSrc}
            className="block h-full w-full object-cover object-center"
          >
            <source src={desktopVideoSrc} type="video/mp4" />
          </video>
        ) : (
          <picture className="block h-full w-full [filter:contrast(1.1)_saturate(1.15)_brightness(0.95)]">
            <source
              media="(min-width: 640px)"
              srcSet={desktopSrcSet || desktopResolvedSrc || desktopImageSrc}
              sizes="100vw"
            />
            {/* Uses getImageProps from next/image for art-directed mobile/desktop srcSet */}
            <img
              {...mobileImgProps}
              alt={desktopImageAlt}
              fetchPriority="high"
              decoding="sync"
              onError={() => {
                if (mobileFallbackSrc && activeMobileSrc !== mobileFallbackSrc) {
                  setMobileErroredSrc(mobileImageSrc);
                }
              }}
              className="h-full w-full object-cover object-center"
            />
          </picture>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#20211F]/96 via-[#20211F]/55 to-transparent sm:from-[#20211F]/92 sm:via-[#20211F]/40"
        />
      </div>

      <HeroStats variant="hero" />

      <Container className="relative z-10 pb-24 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div ref={headlineRef} className="lg:col-span-8">
            <p
              data-hero-animate
              className="text-eyebrow mb-4 text-[#C7A982]"
            >
              {eyebrow}
            </p>

            <h1 data-hero-animate className="text-hero text-[#F4F1EA]">
              <span className="block">{headlineLine1}</span>
              {headlineLine2 ? (
                <span className="block">{headlineLine2}</span>
              ) : null}
            </h1>

            {description ? (
              <p
                data-hero-animate
                className="mt-6 max-w-xl text-base text-[#F4F1EA]/85 sm:text-lg"
              >
                {description}
              </p>
            ) : null}

            <div
              data-hero-animate
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button
                href={SITE_ROUTES.contact}
                variant="secondary"
                size="lg"
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
                className="border-[#F4F1EA] bg-[#F4F1EA] text-[#20211F] hover:border-[#997C59] hover:bg-[#997C59]"
              >
                {primaryCta}
              </Button>

              <Button
                href={secondaryHref}
                variant="outline"
                size="lg"
                className="border-[#F4F1EA]/55! text-[#F4F1EA]! hover:border-[#F4F1EA]! hover:bg-[#F4F1EA]! hover:text-[#20211F]!"
              >
                {secondaryCta}
              </Button>
            </div>
          </div>

          <div className="flex items-end justify-between gap-6 border-t border-[rgba(244,241,234,0.2)] pt-5 lg:col-span-4 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
            <p className="max-w-xs text-xs uppercase tracking-[0.14em] text-[#B9B1A3] lg:text-right">
              {caption}
            </p>

            <a
              href="#who-we-are"
              aria-label={tAcc("scrollToIntro")}
              data-cursor="link"
              className="inline-flex min-h-11 items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F4F1EA] transition-colors hover:text-[#C7A982]"
            >
              <span>{tHero("scroll")}</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
