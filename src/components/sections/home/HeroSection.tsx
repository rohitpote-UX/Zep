"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image, { getImageProps } from "next/image";
import { ArrowDown, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { zepContact } from "@/data/zep";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_ROUTES } from "@/lib/constants";
import { ensureGsapRegistered, MOTION_DURATIONS, MOTION_EASES } from "@/lib/motion";
import { buildSafeTelHref, buildSafeWhatsAppHref } from "@/lib/utils";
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
  readonly phoneDisplay?: string;
  readonly phoneTel?: string;
  readonly whatsappDigits?: string;
  /** Extra real project photos that gently crossfade on tablet/desktop. */
  readonly desktopSlides?: readonly { readonly src: string; readonly alt: string }[];
}

const HERO_SLIDE_INTERVAL_MS = 6500;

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
  mobileFallbackSrc = "/images/zep/hero/zep-mobile-hero-stone-porch-clean-480.webp",
  desktopVideoSrc,
  caption,
  phoneDisplay = zepContact.phones[0].display,
  phoneTel = zepContact.phones[0].tel,
  whatsappDigits = zepContact.phones[0].whatsappDigits,
  desktopSlides = [],
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const tHero = useTranslations("home.hero");
  const tAcc = useTranslations("accessibility");
  const tCommon = useTranslations("common");
  const telHref = buildSafeTelHref(phoneTel);
  const whatsappHref = buildSafeWhatsAppHref(whatsappDigits);

  const [activeSlide, setActiveSlide] = useState<number>(0);
  const slideCount = desktopSlides.length + 1;

  useEffect(() => {
    // Slides are only shown when there is no hero video.
    if (prefersReducedMotion || slideCount < 2 || desktopVideoSrc) {
      return;
    }
    if (!window.matchMedia("(min-width: 640px)").matches) {
      return;
    }
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slideCount);
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion, slideCount, desktopVideoSrc]);

  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  // Pause the background video once the hero is scrolled away (saves CPU/battery).
  useEffect(() => {
    const video = heroVideoRef.current;
    const section = sectionRef.current;
    if (!video || !section || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [desktopVideoSrc, prefersReducedMotion]);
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
        { scale: 1.07 },
        {
          scale: 1,
          duration: MOTION_DURATIONS.cinematic * 1.6,
          ease: MOTION_EASES.out,
          clearProps: "transform",
        }
      );

      // Subtle continuous Ken-Burns breathing zoom on desktop when not reduced-motion
      gsap.to(media, {
        scale: 1.04,
        duration: 14,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: MOTION_DURATIONS.cinematic * 1.6,
      });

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
            ref={heroVideoRef}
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

        {/* Crossfading real project photos (tablet/desktop only, decorative) */}
        {!desktopVideoSrc && desktopSlides.length > 0 ? (
          <div aria-hidden="true" className="absolute inset-0 hidden sm:block">
            {desktopSlides.map((slide, index) => (
              <Image
                key={slide.src}
                src={slide.src}
                alt=""
                fill
                sizes="100vw"
                quality={90}
                className={`object-cover object-center transition-opacity duration-[1600ms] ease-in-out [filter:contrast(1.05)_saturate(1.12)] ${
                  activeSlide === index + 1 ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        ) : null}

        {/* Lighter overlays: the photo stays visible, text stays readable */}
        <div
          aria-hidden="true"
          style={{ background: "var(--gradient-dusk)" }}
          className="absolute inset-0 opacity-30 sm:opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#20211F]/95 via-[#20211F]/55 to-[#20211F]/35 sm:via-[#20211F]/25 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-r from-[#20211F]/75 via-[#20211F]/25 to-transparent sm:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#20211F]/55 to-transparent"
        />
      </div>

      {slideCount > 1 && !desktopVideoSrc ? (
        <div
          aria-hidden="true"
          className="absolute right-[var(--page-gutter)] bottom-6 z-10 hidden items-center gap-2 sm:flex"
        >
          {Array.from({ length: slideCount }).map((_, index) => (
            <span
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${
                activeSlide === index
                  ? "w-8 bg-[var(--color-marigold)]"
                  : "w-3 bg-[#F4F1EA]/45"
              }`}
            />
          ))}
        </div>
      ) : null}

      <HeroStats variant="hero" />

      <Container className="relative z-10 pb-24 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div ref={headlineRef} className="lg:col-span-8">
            <p
              data-hero-animate
              className="text-eyebrow mb-4 text-[var(--color-marigold)]"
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
                className="mt-6 max-w-xl text-base text-[#F4F1EA]/90 sm:text-lg"
              >
                {description}
              </p>
            ) : null}

            <div
              data-hero-animate
              className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Button
                href={SITE_ROUTES.contact}
                variant="accent"
                size="lg"
                className="max-sm:h-full max-sm:w-full max-sm:gap-1.5! max-sm:px-2.5! max-sm:py-3! max-sm:text-center max-sm:text-[11px]! max-sm:leading-tight max-sm:tracking-[0.06em]!"
                icon={<ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />}
              >
                {primaryCta}
              </Button>

              <Button
                href={secondaryHref}
                variant="outline"
                size="lg"
                className="border-[#F4F1EA]/70! bg-[#20211F]/35! text-[#F4F1EA]! backdrop-blur-sm hover:border-[#F4F1EA]! hover:bg-[#F4F1EA]! hover:text-[#20211F]! max-sm:h-full max-sm:w-full max-sm:px-2.5! max-sm:py-3! max-sm:text-center max-sm:text-[11px]! max-sm:leading-tight max-sm:tracking-[0.06em]!"
              >
                {secondaryCta}
              </Button>
            </div>

            {(telHref || whatsappHref) ? (
              <div
                data-hero-animate
                className="mt-3.5 grid grid-cols-2 gap-2.5 sm:mt-5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
              >
                {telHref ? (
                  <a
                    href={telHref}
                    aria-label={tAcc("callPhone", {
                      brandName: tCommon("brandName"),
                      phone: phoneDisplay,
                    })}
                    data-cursor="button"
                    className="inline-flex min-h-11 items-center gap-2 border border-[#F4F1EA]/30 bg-[#20211F]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F1EA] backdrop-blur-sm transition-colors hover:border-[var(--color-marigold)] hover:text-[var(--color-marigold)] max-sm:h-full max-sm:w-full max-sm:justify-center max-sm:gap-1.5 max-sm:px-2 max-sm:py-2.5 max-sm:text-center max-sm:text-[11px] max-sm:leading-tight max-sm:tracking-[0.05em]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--color-marigold)]" strokeWidth={1.8} />
                    <span>{tHero("callNow", { phone: phoneDisplay })}</span>
                  </a>
                ) : null}

                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={tAcc("messageWhatsapp", {
                      brandName: tCommon("brandName"),
                      phone: phoneDisplay,
                    })}
                    data-cursor="button"
                    className="inline-flex min-h-11 items-center gap-2 border border-[var(--color-whatsapp)]/55 bg-[#20211F]/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F1EA] backdrop-blur-sm transition-colors hover:bg-[var(--color-whatsapp)] hover:text-[#20211F] max-sm:h-full max-sm:w-full max-sm:justify-center max-sm:gap-1.5 max-sm:px-2 max-sm:py-2.5 max-sm:text-center max-sm:text-[11px] max-sm:leading-tight max-sm:tracking-[0.05em]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[var(--color-whatsapp)]" strokeWidth={1.8} />
                    <span>{tHero("chatWhatsapp")}</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="flex items-end justify-between gap-6 border-t border-[rgba(244,241,234,0.2)] pt-5 lg:col-span-4 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
            <p className="max-w-xs text-xs uppercase tracking-[0.14em] text-[#D5DBF0] lg:text-right">
              {caption}
            </p>

            <a
              href="#who-we-are"
              aria-label={tAcc("scrollToIntro")}
              data-cursor="link"
              className="inline-flex min-h-11 items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F4F1EA] transition-colors hover:text-[var(--color-marigold)]"
            >
              <span>{tHero("scroll")}</span>
              <ArrowDown className="h-3.5 w-3.5 text-[var(--color-marigold)]" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
