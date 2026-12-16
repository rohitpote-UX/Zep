"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Expand, Film } from "lucide-react";
import {
  GALLERY_FILTER_KEY_MAP,
  resolveGalleryItemCopy,
} from "@/i18n/mappings";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { GalleryCategoryFilter, GalleryItem } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button, Container, SectionHeading } from "@/components/ui";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";

export interface GalleryPreviewSectionProps {
  readonly items: readonly GalleryItem[];
}

const PREVIEW_FILTERS: readonly GalleryCategoryFilter[] = [
  "All",
  "Completed projects",
  "Ongoing projects",
  "Construction process",
  "Interior",
  "Architecture",
];

const CHIP_TONES = [
  "bg-[var(--color-terracotta-tint)] text-[#7D351A] border-[var(--color-terracotta)]/30",
  "bg-[var(--color-sage-tint)] text-[#254B40] border-[var(--color-basalt-green)]/30",
  "bg-[var(--color-marigold-tint)] text-[#6C4904] border-[var(--color-marigold)]/45",
  "bg-[var(--color-dusk-tint)] text-[#212945] border-[var(--color-dusk)]/30",
] as const;

export function GalleryPreviewSection({ items }: GalleryPreviewSectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryFilter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [erroredSrcs, setErroredSrcs] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();
  const tGallery = useTranslations("gallery");
  const tMedia = useTranslations("media");
  const tAcc = useTranslations("accessibility");

  const previewItems = useMemo(() => {
    const filtered =
      activeFilter === "All"
        ? items
        : items.filter(
            (item) =>
              item.category === activeFilter || item.tags.includes(activeFilter)
          );
    return filtered.slice(0, 5);
  }, [activeFilter, items]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="section-space bg-gradient-to-b from-[var(--color-dusk-tint)] to-[var(--color-paper)]">
      <Container>
        <SectionHeading
          eyebrow={tGallery("eyebrow")}
          title={tGallery("page.previewTitle")}
          description={tGallery("page.previewDescription")}
          alignment="split"
        />

        {/* Colourful Filter Chip Row */}
        <div
          role="tablist"
          aria-label={tAcc("galleryFilterTabs")}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {PREVIEW_FILTERS.map((filter, idx) => {
            const isSelected = activeFilter === filter;
            const filterKey = GALLERY_FILTER_KEY_MAP[filter];
            const filterLabel = filterKey
              ? tGallery(`filters.${filterKey}`)
              : filter;
            const toneClass = CHIP_TONES[idx % CHIP_TONES.length];

            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(null);
                }}
                data-cursor="button"
                className={cn(
                  "relative min-h-10 border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.11em] transition-colors",
                  isSelected
                    ? "border-[var(--color-ink)] text-[#F4F1EA]"
                    : cn(toneClass, "hover:border-[var(--color-ink)]")
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "gallery-preview-chip"}
                    aria-hidden="true"
                    className="absolute inset-0 bg-[var(--color-ink)]"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                ) : null}
                <span className="relative z-10">{filterLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {previewItems.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-7 aspect-[16/10]"
                : idx === 1
                  ? "lg:col-span-5 aspect-[4/3] lg:aspect-[16/11]"
                  : "lg:col-span-4 aspect-[4/3]";

            const localized = resolveGalleryItemCopy(item, tGallery, tMedia);
            const fallbackUrl =
              item.fallbackSrc ?? ZEP_MEDIA_BY_ID["img-037"].fallbackSrc;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                data-cursor="view"
                className={cn(
                  "group relative overflow-hidden bg-[var(--color-surface)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]",
                  spanClass
                )}
              >
                <Image
                  src={
                    erroredSrcs[item.src] && fallbackUrl !== item.src
                      ? fallbackUrl
                      : item.src
                  }
                  alt={localized.caption}
                  fill
                  loading="lazy"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 45vw"
                  placeholder={
                    item.blurDataURL && !erroredSrcs[item.src] ? "blur" : undefined
                  }
                  blurDataURL={!erroredSrcs[item.src] ? item.blurDataURL : undefined}
                  onError={() => {
                    if (fallbackUrl !== item.src) {
                      setErroredSrcs((prev) => ({ ...prev, [item.src]: true }));
                    }
                  }}
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#20211F]/84 via-transparent to-transparent opacity-85 transition-opacity sm:opacity-75 sm:group-hover:opacity-95"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#F4F1EA]">
                  <div>
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-marigold)]">
                      {localized.category}
                    </p>
                    <p className="mt-1 font-display text-xl sm:text-2xl">
                      {localized.title}
                    </p>
                    <span className="sr-only">{tAcc("openInLightbox")}</span>
                  </div>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[rgba(244,241,234,0.3)] bg-[#20211F]/65">
                    {item.mediaType === "video" ? (
                      <Film className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <Expand className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12 flex justify-start sm:justify-end">
          <Button
            href={SITE_ROUTES.gallery}
            variant="accent"
            size="lg"
            icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
          >
            {tGallery("page.openFullGallery")}
          </Button>
        </div>
      </Container>

      <GalleryLightbox
        items={previewItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
