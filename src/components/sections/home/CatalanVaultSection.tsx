"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button, Container, RevealText } from "@/components/ui";
import { SwipeHint } from "@/components/ui/SwipeHint";

type VaultCategory = "all" | "geometry" | "shell" | "workshop";

interface VaultPlate {
  readonly id: "p1" | "p2" | "p3" | "p4" | "p5" | "p6" | "p7" | "p8" | "p9";
  readonly number: string;
  readonly src: string;
  readonly category: Exclude<VaultCategory, "all">;
  readonly objectPosition?: string;
}

const VAULT_PLATES: readonly VaultPlate[] = [
  {
    id: "p1",
    number: "01",
    src: ZEP_MEDIA_BY_ID["img-111"].src,
    category: "shell",
    objectPosition: "50% 45%",
  },
  {
    id: "p2",
    number: "02",
    src: ZEP_MEDIA_BY_ID["img-080"].src,
    category: "geometry",
    objectPosition: "50% 45%",
  },
  {
    id: "p3",
    number: "03",
    src: ZEP_MEDIA_BY_ID["img-109"].src,
    category: "shell",
    objectPosition: "50% 45%",
  },
  {
    id: "p4",
    number: "04",
    src: ZEP_MEDIA_BY_ID["img-112"].src,
    category: "geometry",
    objectPosition: "50% 45%",
  },
  {
    id: "p5",
    number: "05",
    src: ZEP_MEDIA_BY_ID["img-029"].src,
    category: "workshop",
    objectPosition: "50% 45%",
  },
  {
    id: "p6",
    number: "06",
    src: ZEP_MEDIA_BY_ID["img-108"].src,
    category: "shell",
    objectPosition: "50% 40%",
  },
  {
    id: "p7",
    number: "07",
    src: ZEP_MEDIA_BY_ID["img-072"].src,
    category: "geometry",
    objectPosition: "50% 50%",
  },
  {
    id: "p8",
    number: "08",
    src: ZEP_MEDIA_BY_ID["img-083"].src,
    category: "workshop",
    objectPosition: "50% 45%",
  },
  {
    id: "p9",
    number: "09",
    src: ZEP_MEDIA_BY_ID["img-061"].src,
    category: "workshop",
    objectPosition: "50% 35%",
  },
];

const FILTER_KEYS: readonly VaultCategory[] = [
  "all",
  "geometry",
  "shell",
  "workshop",
];

function PlateFrame({
  plate,
  title,
  caption,
  tag,
  platePrefix,
  inspectHint,
  featured = false,
  onSelect,
  className,
}: {
  readonly plate: VaultPlate;
  readonly title: string;
  readonly caption: string;
  readonly tag: string;
  readonly platePrefix: string;
  readonly inspectHint: string;
  readonly featured?: boolean;
  readonly onSelect: () => void;
  readonly className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col border border-[var(--color-line)] bg-[var(--color-surface)] p-2.5 transition-all duration-500 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-[var(--color-marigold)]/65 hover:shadow-[0_22px_48px_-24px_rgba(32,33,31,0.35)] sm:p-3",
        className
      )}
    >
      {/* Architectural corner registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 border-t border-l border-[var(--color-accent-ink)]/45 transition-colors group-hover:border-[var(--color-accent-ink)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 h-2 w-2 border-r border-b border-[var(--color-accent-ink)]/45 transition-colors group-hover:border-[var(--color-accent-ink)]"
      />

      <button
        type="button"
        onClick={onSelect}
        data-cursor="view"
        aria-label={`${inspectHint}: ${title}`}
        className={cn(
          "relative w-full overflow-hidden bg-[var(--color-surface)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
          featured
            ? "aspect-[3/4] lg:min-h-[460px] lg:flex-1 lg:aspect-auto"
            : "aspect-[4/3]"
        )}
      >
        <Image
          src={plate.src}
          alt={title}
          fill
          sizes={
            featured
              ? "(max-width: 1023px) 100vw, 42vw"
              : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 28vw"
          }
          style={{ objectPosition: plate.objectPosition ?? "center" }}
          className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
        />

        {/* Subtle gradient vignette for plate index legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20211F]/70 via-transparent to-[#20211F]/25 opacity-80 transition-opacity duration-500 group-hover:opacity-95"
        />

        {/* Top plate number + category pill */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="border border-[#F4F1EA]/25 bg-[#20211F]/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F1EA] backdrop-blur-sm">
            {`${platePrefix} ${plate.number}`}
          </span>

          <span className="inline-flex h-7 w-7 items-center justify-center border border-[#F4F1EA]/25 bg-[#20211F]/75 text-[#F4F1EA] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
        </div>

        {/* Bottom tag inside image frame for featured plate */}
        {featured ? (
          <div className="pointer-events-none absolute inset-x-4 bottom-4">
            <span className="inline-flex items-center gap-2 border border-[#C7A982]/45 bg-[#20211F]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C7A982] backdrop-blur-sm">
              <span aria-hidden="true" className="h-px w-4 bg-[#C7A982]" />
              {tag}
            </span>
          </div>
        ) : null}
      </button>

      {/* Architectural Plate Metadata Footer */}
      <div className="flex flex-col justify-between gap-1.5 px-1 pt-3 pb-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            className={cn(
              "font-display leading-snug text-[var(--color-ink)]",
              featured ? "text-2xl sm:text-[1.65rem]" : "text-lg sm:text-xl"
            )}
          >
            {title}
          </h3>
          {!featured ? (
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-accent-ink)]">
              {tag}
            </span>
          ) : null}
        </div>
        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--color-muted-ink)] sm:text-[13px]">
          {caption}
        </p>
      </div>
    </article>
  );
}

/**
 * Architectural showcase highlighting ZEP Construction's Catalan Vault &
 * sustainable mud-pot masonry workshop across all 9 documented field plates.
 */
export function CatalanVaultSection() {
  const tVault = useTranslations("home.catalanVault");
  const [activeFilter, setActiveFilter] = useState<VaultCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePlates = useMemo(() => {
    if (activeFilter === "all") {
      return VAULT_PLATES;
    }
    return VAULT_PLATES.filter((plate) => plate.category === activeFilter);
  }, [activeFilter]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visiblePlates.length) % visiblePlates.length;
    });
  }, [visiblePlates.length]);

  const handleNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visiblePlates.length;
    });
  }, [visiblePlates.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCloseLightbox();
      } else if (event.key === "ArrowLeft") {
        handlePrevLightbox();
      } else if (event.key === "ArrowRight") {
        handleNextLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, handleCloseLightbox, handlePrevLightbox, handleNextLightbox]);

  const activeLightboxPlate =
    lightboxIndex !== null ? visiblePlates[lightboxIndex] : null;

  const isEditorialBento = activeFilter === "all";
  const featuredPlate = visiblePlates[0];
  const upperClusterPlates = visiblePlates.slice(1, 5);
  const lowerStripPlates = visiblePlates.slice(5);

  return (
    <section
      data-theme="earth"
      className="section-space relative overflow-hidden bg-[var(--color-basalt-green)] text-[#F4F1EA]"
    >
      <Container>
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RevealText y={14}>
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-marigold)]"
                />
                <p className="text-eyebrow text-[var(--color-marigold-ink)]">
                  {tVault("eyebrow")}
                </p>
              </div>
            </RevealText>

            <RevealText delay={0.05} y={24}>
              <h2 className="text-h1 text-[#F4F1EA]">
                {tVault("title")}
              </h2>
            </RevealText>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <RevealText delay={0.1} y={16}>
              <p className="text-sm leading-relaxed text-[#DCE8DE] sm:text-base">
                {tVault("description")}
              </p>
            </RevealText>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button
                href={SITE_ROUTES.services}
                variant="outline"
                size="sm"
                icon={<ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />}
                className="border-[#F4F1EA]/45 text-[#F4F1EA] hover:border-[var(--color-marigold)] hover:bg-[var(--color-marigold)] hover:text-[#20211F]"
              >
                {tVault("cta")}
              </Button>
            </div>
          </div>
        </div>

        {/* Stage Filter Tabs */}
        <div
          role="tablist"
          aria-label={tVault("eyebrow")}
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[var(--color-line)] pb-5"
        >
          {FILTER_KEYS.map((key) => {
            const isSelected = activeFilter === key;
            const count =
              key === "all"
                ? VAULT_PLATES.length
                : VAULT_PLATES.filter((p) => p.category === key).length;

            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveFilter(key);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200",
                  isSelected
                    ? "border-[var(--color-marigold)] bg-[var(--color-marigold)] text-[#20211F] font-semibold"
                    : "border-[var(--color-line)] bg-[var(--color-surface)] text-[#DCE8DE] hover:border-[#F4F1EA] hover:text-[#F4F1EA]"
                )}
              >
                <span>{tVault(`filters.${key}`)}</span>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    isSelected
                      ? "text-[#20211F]/80"
                      : "text-[#C2D4C7]"
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Phones: one swipeable row instead of nine stacked photos */}
        <SwipeHint tone="dark" className="mt-8 sm:hidden" />
        <div className="-mx-[var(--page-gutter)] mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--page-gutter)] px-[var(--page-gutter)] pb-4 [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden">
          {visiblePlates.map((plate, idx) => (
            <div key={plate.id} className="w-[78vw] shrink-0 snap-start">
              <PlateFrame
                plate={plate}
                title={tVault(`plates.${plate.id}.title`)}
                caption={tVault(`plates.${plate.id}.caption`)}
                tag={tVault(`plates.${plate.id}.tag`)}
                platePrefix={tVault("platePrefix")}
                inspectHint={tVault("inspectHint")}
                onSelect={() => setLightboxIndex(idx)}
              />
            </div>
          ))}
        </div>

        {/* Asymmetric Architectural Plate Showcase (tablet & desktop) */}
        <div className="hidden sm:block">
        {isEditorialBento && featuredPlate ? (
          <div className="mt-10 space-y-5">
            {/* Top Bento: 1 Tall Hero Plate + 4 Asymmetric Cluster Plates */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5 flex">
                <PlateFrame
                  plate={featuredPlate}
                  title={tVault(`plates.${featuredPlate.id}.title`)}
                  caption={tVault(`plates.${featuredPlate.id}.caption`)}
                  tag={tVault(`plates.${featuredPlate.id}.tag`)}
                  platePrefix={tVault("platePrefix")}
                  inspectHint={tVault("inspectHint")}
                  featured
                  onSelect={() => setLightboxIndex(0)}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {upperClusterPlates.map((plate, idx) => (
                  <PlateFrame
                    key={plate.id}
                    plate={plate}
                    title={tVault(`plates.${plate.id}.title`)}
                    caption={tVault(`plates.${plate.id}.caption`)}
                    tag={tVault(`plates.${plate.id}.tag`)}
                    platePrefix={tVault("platePrefix")}
                    inspectHint={tVault("inspectHint")}
                    onSelect={() => setLightboxIndex(idx + 1)}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Architectural Plate Strip: Plates 06-09 */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {lowerStripPlates.map((plate, idx) => (
                <PlateFrame
                  key={plate.id}
                  plate={plate}
                  title={tVault(`plates.${plate.id}.title`)}
                  caption={tVault(`plates.${plate.id}.caption`)}
                  tag={tVault(`plates.${plate.id}.tag`)}
                  platePrefix={tVault("platePrefix")}
                  inspectHint={tVault("inspectHint")}
                  onSelect={() => setLightboxIndex(idx + 5)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePlates.map((plate, idx) => (
              <PlateFrame
                key={plate.id}
                plate={plate}
                title={tVault(`plates.${plate.id}.title`)}
                caption={tVault(`plates.${plate.id}.caption`)}
                tag={tVault(`plates.${plate.id}.tag`)}
                platePrefix={tVault("platePrefix")}
                inspectHint={tVault("inspectHint")}
                onSelect={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        )}
        </div>
      </Container>

      {/* Editorial Plate Lightbox */}
      {activeLightboxPlate ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tVault(`plates.${activeLightboxPlate.id}.title`)}
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-[#20211F]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={handleCloseLightbox}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col border border-[#F4F1EA]/20 bg-[#20211F] p-3 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#F4F1EA]/15 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7A982]">
                  {`${tVault("platePrefix")} ${activeLightboxPlate.number}`}
                </span>
                <span className="text-xs uppercase tracking-[0.14em] text-[#B9B1A3]">
                  {tVault(`plates.${activeLightboxPlate.id}.tag`)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label={tVault("closeViewer")}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161715] sm:aspect-[16/10]">
              <Image
                src={activeLightboxPlate.src}
                alt={tVault(`plates.${activeLightboxPlate.id}.title`)}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl text-[#F4F1EA]">
                  {tVault(`plates.${activeLightboxPlate.id}.title`)}
                </h3>
                <p className="mt-1 text-sm text-[#B9B1A3]">
                  {tVault(`plates.${activeLightboxPlate.id}.caption`)}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevLightbox}
                  aria-label={tVault("previousPlate")}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNextLightbox}
                  aria-label={tVault("nextPlate")}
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
