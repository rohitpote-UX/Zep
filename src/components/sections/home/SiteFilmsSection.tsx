"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Film } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Container } from "@/components/ui";

/** Site / walkthrough reels already published on the Films page. */
const HOME_FILMS = [
  { id: "r7", src: "/videos/showcase/zep-video-07.mp4", frame: "border-[var(--color-marigold)]" },
  { id: "r9", src: "/videos/showcase/zep-video-09.mp4", frame: "border-[var(--color-terracotta)]" },
  { id: "r4", src: "/videos/showcase/zep-video-04.mp4", frame: "border-[var(--color-sage-tint)]" },
] as const;

function FilmCard({
  src,
  title,
  tag,
  frame,
  autoPlay,
}: {
  readonly src: string;
  readonly title: string;
  readonly tag: string;
  readonly frame: string;
  readonly autoPlay: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Play muted only while the card is on screen; pause when it leaves.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlay) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [autoPlay]);

  return (
    <figure
      className={cn(
        "group relative w-[70vw] max-w-[300px] shrink-0 snap-center overflow-hidden border-4 bg-[#20211F] shadow-[0_24px_40px_-24px_rgba(0,0,0,0.8)] sm:w-auto sm:max-w-none",
        frame
      )}
    >
      <video
        ref={videoRef}
        src={`${src}#t=0.1`}
        muted
        loop
        playsInline
        preload="metadata"
        controls={!autoPlay}
        aria-label={title}
        className="aspect-[9/16] w-full object-cover"
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20211F] via-[#20211F]/70 to-transparent p-4 pt-12 text-[#F4F1EA]">
        <span className="inline-block bg-[var(--color-marigold)] px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#20211F]">
          {tag}
        </span>
        <span className="mt-2 block text-base leading-snug font-semibold">{title}</span>
      </figcaption>
    </figure>
  );
}

/**
 * Home "work in motion" strip: three real ZEP reels on a dark, warm band.
 */
export function SiteFilmsSection() {
  const tHome = useTranslations("home.siteFilms");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section-space relative overflow-hidden bg-[#20211F] text-[#F4F1EA]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[var(--color-terracotta)]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[var(--color-marigold)]/20 blur-3xl"
      />
      <Container className="relative grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-marigold)]">
            <Film className="h-4 w-4" strokeWidth={1.8} />
            {tHome("eyebrow")}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">
            {tHome("title")}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#F4F1EA]/80">
            {tHome("description")}
          </p>
          <Link
            href={SITE_ROUTES.videos}
            className="mt-8 inline-flex min-h-12 items-center gap-2 bg-[var(--color-terracotta)] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#20211F] transition-colors hover:bg-[var(--color-marigold)]"
          >
            {tHome("cta")}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>

        <div className="-mx-[var(--page-gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--page-gutter)] pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {HOME_FILMS.map((film, index) => (
            <div key={film.id} className={cn(index === 1 && "sm:translate-y-8")}>
              <FilmCard
                src={film.src}
                frame={film.frame}
                title={tHome(`items.${film.id}.title`)}
                tag={tHome(`items.${film.id}.tag`)}
                autoPlay={!prefersReducedMotion}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
