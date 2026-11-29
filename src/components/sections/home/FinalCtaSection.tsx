"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { type ZepLocale } from "@/data/zep";
import { SITE_ROUTES } from "@/lib/constants";
import { Button, Container, RevealText } from "@/components/ui";

export interface FinalCtaSectionProps {
  readonly ctaLabel?: string;
  /** @deprecated – video background is now used; this prop is accepted but ignored */
  readonly backgroundImageSrc?: string;
  /** @deprecated – video background is now used; this prop is accepted but ignored */
  readonly backgroundImageAlt?: string;
  /** @deprecated – video background is now used; this prop is accepted but ignored */
  readonly backgroundImageBlurDataURL?: string;
  /** @deprecated – video background is now used; this prop is accepted but ignored */
  readonly backgroundImageFallbackSrc?: string;
  readonly locale?: ZepLocale;
}

export function FinalCtaSection({
  ctaLabel,
}: FinalCtaSectionProps) {
  const tCta = useTranslations("home.finalCta");
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldLoadVideo) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setShouldLoadVideo(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldLoadVideo]);

  useEffect(() => {
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Ignore autoplay restrictions cleanly
      });
    }
  }, [shouldLoadVideo]);

  const eyebrow = tCta("eyebrow");
  const heading = tCta("heading");
  const description = tCta("description");
  const buttonText = ctaLabel ?? tCta("primaryButton");

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative overflow-hidden bg-[#20211F] py-24 text-[#F4F1EA] sm:py-32 lg:py-40"
    >
      {/* Deferred video background: loads only when approaching viewport */}
      <div className="pointer-events-none absolute inset-0">
        <video
          ref={videoRef}
          src={shouldLoadVideo ? "/videos/footer-cta.mp4" : undefined}
          autoPlay={shouldLoadVideo}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        {/* Lighter left-to-right gradient so video remains visible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#20211F]/85 via-[#20211F]/50 to-[#20211F]/20"
        />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <RevealText y={14}>
            <p className="text-eyebrow mb-5 text-[#C7A982]">
              {eyebrow}
            </p>
          </RevealText>

          <RevealText delay={0.06} y={24}>
            <h2 className="text-hero text-[#F4F1EA]">
              {heading}
            </h2>
          </RevealText>

          <RevealText delay={0.12} y={18}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#B9B1A3] sm:text-lg">
              {description}
            </p>
          </RevealText>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button
              href={SITE_ROUTES.contact}
              variant="secondary"
              size="lg"
              icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
              className="border-[#F4F1EA] bg-[#F4F1EA] text-[#20211F] hover:border-[#997C59] hover:bg-[#997C59]"
            >
              {buttonText}
            </Button>

            <Button
              href="https://wa.me/917057897434"
              external
              variant="outline"
              size="lg"
              className="border-[#F4F1EA]/45 text-[#F4F1EA] hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
            >
              {tCta("whatsappButton")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
