"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Expand, Film } from "lucide-react";
import {
  GALLERY_FILTER_KEY_MAP,
  resolveGalleryItemCopy,
} from "@/i18n/mappings";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { GalleryCategoryFilter, GalleryItem } from "@/lib/api/types";
import { MOTION_EASES } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ApiStatusNotice } from "@/components/ui";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";

const GALLERY_FILTERS: readonly GalleryCategoryFilter[] = [
  "All",
  "Completed projects",
  "Ongoing projects",
  "Construction process",
  "Architecture",
  "Interior",
  "Video",
];

export interface GalleryDirectoryProps {
  readonly items: readonly GalleryItem[];
  readonly unavailable?: boolean;
}

export function GalleryDirectory({
  items,
  unavailable = false,
}: GalleryDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryFilter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [erroredSrcs, setErroredSrcs] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();
  const tGallery = useTranslations("gallery");
  const tMedia = useTranslations("media");
  const tAcc = useTranslations("accessibility");

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") {
      return items;
    }
    return items.filter(
      (item) =>
        item.category === activeFilter || item.tags.includes(activeFilter)
    );
  }, [activeFilter, items]);

  if (unavailable) {
    return <ApiStatusNotice contextLabel={tGallery("page.noticeContext")} />;
  }

  return (
    <div className="space-y-10">
      <div
        role="tablist"
        aria-label={tAcc("galleryFilterTabs")}
        className="flex flex-wrap gap-2.5 border-b border-[var(--color-line)] pb-6"
      >
        {GALLERY_FILTERS.map((filter) => {
          const isSelected = activeFilter === filter;
          const filterKey = GALLERY_FILTER_KEY_MAP[filter];
          const filterLabel = filterKey
            ? tGallery(`filters.${filterKey}`)
            : filter;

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
                "min-h-10 border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                isSelected
                  ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                  : "border-[var(--color-line)] bg-transparent text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              )}
            >
              {filterLabel}
            </button>
          );
        })}
      </div>

      {filteredItems.length === 0 ? (
        <div className="border border-[var(--color-line)] px-6 py-14 text-center text-sm text-[var(--color-muted-ink)]">
          {tGallery("page.emptyState")}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const localized = resolveGalleryItemCopy(item, tGallery, tMedia);

            return (
              <motion.button
                key={item.id}
                type="button"
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.3,
                  ease: MOTION_EASES.framerOut,
                }}
                onClick={() => setLightboxIndex(idx)}
                data-cursor="view"
                className="group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface)]">
                  <Image
                    src={
                      erroredSrcs[item.src] &&
                      (item.fallbackSrc ?? ZEP_MEDIA_BY_ID["img-037"].fallbackSrc) !==
                        item.src
                        ? (item.fallbackSrc ?? ZEP_MEDIA_BY_ID["img-037"].fallbackSrc)
                        : item.src
                    }
                    alt={localized.caption}
                    fill
                    loading={idx < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    placeholder={
                      item.blurDataURL && !erroredSrcs[item.src] ? "blur" : undefined
                    }
                    blurDataURL={!erroredSrcs[item.src] ? item.blurDataURL : undefined}
                    onError={() => {
                      const fallback =
                        item.fallbackSrc ?? ZEP_MEDIA_BY_ID["img-037"].fallbackSrc;
                      if (fallback !== item.src) {
                        setErroredSrcs((prev) => ({ ...prev, [item.src]: true }));
                      }
                    }}
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center border border-[rgba(244,241,234,0.3)] bg-[#20211F]/75 text-[#F4F1EA]"
                  >
                    {item.mediaType === "video" ? (
                      <Film className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <Expand className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </span>
                </div>

                <div className="mt-4 border-b border-[var(--color-line)] pb-4">
                  <p className="text-eyebrow text-[var(--color-accent-ink)]">
                    {localized.category}
                  </p>
                  <p className="mt-1.5 font-display text-2xl text-[var(--color-ink)]">
                    {localized.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-muted-ink)]">
                    {localized.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
