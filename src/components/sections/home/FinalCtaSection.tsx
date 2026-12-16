"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { zepContact, type ZepLocale } from "@/data/zep";
import { ZEP_MEDIA_SLOTS } from "@/data/zep-media";
import { SITE_ROUTES } from "@/lib/constants";
import { buildSafeTelHref, buildSafeWhatsAppHref } from "@/lib/utils";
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

  // Play only while the section is on screen; pause to save CPU/battery otherwise.
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!shouldLoadVideo || !video || !section) return;
    if (typeof IntersectionObserver === "undefined") {
      video.play().catch(() => undefined);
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
  }, [shouldLoadVideo]);

  const eyebrow = tCta("eyebrow");
  const heading = tCta("heading");
  const description = tCta("description");
  const buttonText = ctaLabel ?? tCta("primaryButton");
  const primaryPhone = zepContact.phones[0];
  const telHref = buildSafeTelHref(primaryPhone.tel) ?? `tel:${primaryPhone.tel}`;
  const whatsappHref =
    buildSafeWhatsAppHref(primaryPhone.whatsappDigits) ?? primaryPhone.whatsapp;

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative overflow-hidden bg-[#20211F] py-24 text-[#F4F1EA] sm:py-32 lg:py-40"
    >
      {/* Deferred video background with real ZEP dusk poster */}
      <div className="pointer-events-none absolute inset-0">
        <video
          ref={videoRef}
          src={shouldLoadVideo ? "/videos/footer-cta.mp4" : undefined}
          poster={shouldLoadVideo ? ZEP_MEDIA_SLOTS.finalCtaBanner.src : undefined}
          autoPlay={shouldLoadVideo}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#20211F]/90 via-[#20211F]/65 to-[#20211F]/35"
        />
        <div
          aria-hidden="true"
          style={{ background: "var(--gradient-warm)" }}
          className="absolute inset-0 opacity-32 mix-blend-soft-light"
        />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <RevealText y={14}>
            <p className="text-eyebrow mb-5 text-[var(--color-marigold)]">
              {eyebrow}
            </p>
          </RevealText>

          <RevealText delay={0.06} y={24}>
            <h2 className="text-hero text-[#F4F1EA]">
              {heading}
            </h2>
          </RevealText>

          <RevealText delay={0.12} y={18}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#E6E2D8] sm:text-lg">
              {description}
            </p>
          </RevealText>

          <div className="mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Button
              href={telHref}
              variant="accent"
              size="lg"
              icon={<Phone className="h-4 w-4" strokeWidth={1.7} />}
            >
              {tCta("callButton", { phone: primaryPhone.display })}
            </Button>

            <Button
              href={whatsappHref}
              external
              variant="whatsapp"
              size="lg"
              icon={<MessageCircle className="h-4 w-4" strokeWidth={1.8} />}
            >
              {tCta("whatsappButton")}
            </Button>

            <Button
              href={SITE_ROUTES.contact}
              variant="outline"
              size="lg"
              icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
              className="border-[#F4F1EA]/55! bg-[#20211F]/40! text-[#F4F1EA]! hover:border-[#F4F1EA]! hover:bg-[#F4F1EA]! hover:text-[#20211F]!"
            >
              {buttonText}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
