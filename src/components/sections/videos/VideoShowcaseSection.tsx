"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button, Container } from "@/components/ui";

type VideoCategory = "all" | "reviews" | "siteWork" | "walkthroughs";

interface VideoReel {
  readonly id: "r1" | "r2" | "r3" | "r4" | "r5" | "r6" | "r7" | "r8" | "r9";
  readonly number: string;
  readonly src: string;
  readonly duration: string;
  readonly category: Exclude<VideoCategory, "all">;
}

const VIDEO_REELS: readonly VideoReel[] = [
  {
    id: "r1",
    number: "01",
    src: "/videos/showcase/zep-video-01.mp4",
    duration: "01:29",
    category: "reviews",
  },
  {
    id: "r2",
    number: "02",
    src: "/videos/showcase/zep-video-02.mp4",
    duration: "01:29",
    category: "reviews",
  },
  {
    id: "r3",
    number: "03",
    src: "/videos/showcase/zep-video-03.mp4",
    duration: "01:29",
    category: "reviews",
  },
  {
    id: "r4",
    number: "04",
    src: "/videos/showcase/zep-video-04.mp4",
    duration: "00:59",
    category: "siteWork",
  },
  {
    id: "r5",
    number: "05",
    src: "/videos/showcase/zep-video-05.mp4",
    duration: "00:40",
    category: "siteWork",
  },
  {
    id: "r6",
    number: "06",
    src: "/videos/showcase/zep-video-06.mp4",
    duration: "00:17",
    category: "walkthroughs",
  },
  {
    id: "r7",
    number: "07",
    src: "/videos/showcase/zep-video-07.mp4",
    duration: "00:18",
    category: "walkthroughs",
  },
  {
    id: "r8",
    number: "08",
    src: "/videos/showcase/zep-video-08.mp4",
    duration: "00:43",
    category: "walkthroughs",
  },
  {
    id: "r9",
    number: "09",
    src: "/videos/showcase/zep-video-09.mp4",
    duration: "00:14",
    category: "walkthroughs",
  },
];

const FILTER_KEYS: readonly VideoCategory[] = [
  "all",
  "reviews",
  "siteWork",
  "walkthroughs",
];

/**
 * Editorial video showcase presenting ZEP Construction's client reviews,
 * live site execution reels, and completed project walkthroughs.
 */
export function VideoShowcaseSection() {
  const tVideos = useTranslations("videos");
  const [activeCategory, setActiveCategory] = useState<VideoCategory>("all");
  const [selectedReelId, setSelectedReelId] = useState<VideoReel["id"]>("r1");
  const [autoPlayTrigger, setAutoPlayTrigger] = useState(false);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);

  const visibleReels = useMemo(() => {
    if (activeCategory === "all") {
      return VIDEO_REELS;
    }
    return VIDEO_REELS.filter((reel) => reel.category === activeCategory);
  }, [activeCategory]);

  const activeReelIndex = useMemo(() => {
    const idx = visibleReels.findIndex((reel) => reel.id === selectedReelId);
    return idx >= 0 ? idx : 0;
  }, [visibleReels, selectedReelId]);

  const activeReel = visibleReels[activeReelIndex] ?? VIDEO_REELS[0];

  if (!activeReel) {
    return null;
  }

  const handleSelectReel = (id: VideoReel["id"], shouldPlay = true) => {
    setSelectedReelId(id);
    setAutoPlayTrigger(shouldPlay);
    playerContainerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  const handlePrevReel = () => {
    const prevIdx =
      (activeReelIndex - 1 + visibleReels.length) % visibleReels.length;
    const target = visibleReels[prevIdx];
    if (target) {
      handleSelectReel(target.id, true);
    }
  };

  const handleNextReel = () => {
    const nextIdx = (activeReelIndex + 1) % visibleReels.length;
    const target = visibleReels[nextIdx];
    if (target) {
      handleSelectReel(target.id, true);
    }
  };

  return (
    <section className="pb-[var(--section-space)]">
      <Container>
        {/* Featured Cinema Screening Frame */}
        <div
          ref={playerContainerRef}
          className="relative border border-[var(--color-line)] bg-[#20211F] p-3 text-[#F4F1EA] shadow-[0_28px_64px_-28px_rgba(32,33,31,0.45)] sm:p-5"
        >
          {/* Architectural corner registration ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-[#C7A982]/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-[#C7A982]/60"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Screening Viewport */}
            <div className="lg:col-span-8">
              <div className="relative aspect-video w-full overflow-hidden border border-[#F4F1EA]/15 bg-[#121311]">
                <video
                  key={activeReel.src}
                  src={activeReel.src}
                  controls
                  autoPlay={autoPlayTrigger}
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* Editorial Metadata & Controls Panel */}
            <div className="flex flex-col justify-between gap-6 border-t border-[#F4F1EA]/15 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-[#C7A982]"
                    />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C7A982]">
                      {tVideos("spotlight.eyebrow")}
                    </span>
                  </div>

                  <span className="border border-[#F4F1EA]/20 bg-[#F4F1EA]/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F1EA]">
                    {`${tVideos("spotlight.reelPrefix")} ${activeReel.number} / ${String(
                      visibleReels.length
                    ).padStart(2, "0")}`}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <span className="border border-[#C7A982]/40 bg-[#C7A982]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C7A982]">
                    {tVideos(`reels.${activeReel.id}.tag`)}
                  </span>
                  <span className="font-mono text-xs text-[#B9B1A3]">
                    {`${tVideos("spotlight.durationLabel")}: ${activeReel.duration}`}
                  </span>
                </div>

                <h2 className="font-display mt-4 text-2xl leading-snug text-[#F4F1EA] sm:text-3xl">
                  {tVideos(`reels.${activeReel.id}.title`)}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#B9B1A3]">
                  {tVideos(`reels.${activeReel.id}.caption`)}
                </p>
              </div>

              <div className="space-y-4 border-t border-[#F4F1EA]/15 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevReel}
                      aria-label={tVideos("spotlight.reelPrefix")}
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextReel}
                      aria-label={tVideos("spotlight.reelPrefix")}
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <Button
                    href={SITE_ROUTES.contact}
                    variant="secondary"
                    size="sm"
                    icon={<ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />}
                    className="border-[#F4F1EA] bg-[#F4F1EA] text-[#20211F] hover:border-[#C7A982] hover:bg-[#C7A982]"
                  >
                    {tVideos("spotlight.cta")}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label={tVideos("banner.eyebrow")}
          className="mt-12 flex flex-wrap items-center gap-2 border-b border-[var(--color-line)] pb-5"
        >
          {FILTER_KEYS.map((key) => {
            const isSelected = activeCategory === key;
            const count =
              key === "all"
                ? VIDEO_REELS.length
                : VIDEO_REELS.filter((r) => r.category === key).length;

            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(key);
                  const firstInCat =
                    key === "all"
                      ? VIDEO_REELS[0]
                      : VIDEO_REELS.find((r) => r.category === key);
                  if (firstInCat) {
                    setSelectedReelId(firstInCat.id);
                    setAutoPlayTrigger(false);
                  }
                }}
                className={cn(
                  "inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200",
                  isSelected
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                    : "border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-muted-ink)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                )}
              >
                <span>{tVideos(`filters.${key}`)}</span>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    isSelected
                      ? "text-[#C7A982]"
                      : "text-[var(--color-muted-ink)]/75"
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* 9-Reel Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleReels.map((reel) => {
            const isActive = reel.id === activeReel.id;
            const title = tVideos(`reels.${reel.id}.title`);
            const caption = tVideos(`reels.${reel.id}.caption`);
            const tag = tVideos(`reels.${reel.id}.tag`);

            return (
              <article
                key={reel.id}
                className={cn(
                  "group relative flex flex-col border bg-[var(--color-paper)] p-2.5 transition-all duration-500 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-24px_rgba(32,33,31,0.22)] sm:p-3",
                  isActive
                    ? "border-[var(--color-accent-ink)] ring-1 ring-[var(--color-accent-ink)]/30"
                    : "border-[var(--color-line)] hover:border-[var(--color-accent-ink)]/60"
                )}
              >
                {/* Architectural corner registration marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 border-t border-l border-[var(--color-accent-ink)]/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 bottom-1.5 h-2 w-2 border-r border-b border-[var(--color-accent-ink)]/45"
                />

                <button
                  type="button"
                  onClick={() => handleSelectReel(reel.id, true)}
                  data-cursor="view"
                  aria-label={`${tVideos("spotlight.selectHint")}: ${title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#181917] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <video
                    src={`${reel.src}#t=0.5`}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20211F]/75 via-[#20211F]/15 to-[#20211F]/30"
                  />

                  {/* Top metadata row */}
                  <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="border border-[#F4F1EA]/25 bg-[#20211F]/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F1EA] backdrop-blur-sm">
                      {`${tVideos("spotlight.reelPrefix")} ${reel.number}`}
                    </span>

                    <span className="border border-[#F4F1EA]/20 bg-[#20211F]/75 px-2 py-0.5 font-mono text-[10px] text-[#F4F1EA] backdrop-blur-sm">
                      {reel.duration}
                    </span>
                  </div>

                  {/* Center Play Indicator */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center border backdrop-blur-sm transition-all duration-300 group-hover:scale-110",
                        isActive
                          ? "border-[#C7A982] bg-[#C7A982] text-[#20211F]"
                          : "border-[#F4F1EA]/45 bg-[#20211F]/75 text-[#F4F1EA] group-hover:border-[#F4F1EA] group-hover:bg-[#F4F1EA] group-hover:text-[#20211F]"
                      )}
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>

                  {isActive ? (
                    <div className="pointer-events-none absolute bottom-3 left-3">
                      <span className="inline-flex items-center gap-1.5 border border-[#C7A982]/60 bg-[#20211F]/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#C7A982] backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C7A982]" />
                        {tVideos("spotlight.playingBadge")}
                      </span>
                    </div>
                  ) : null}
                </button>

                <div className="flex flex-1 flex-col justify-between gap-2 px-1 pt-3.5 pb-1">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent-ink)]">
                        {tag}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-xl leading-snug text-[var(--color-ink)]">
                      {title}
                    </h3>
                  </div>

                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--color-muted-ink)] sm:text-[13px]">
                    {caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
