"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Expand, Film } from "lucide-react";
import { resolveGalleryItemCopy } from "@/i18n/mappings";
import type { GalleryItem } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button, Container, SectionHeading } from "@/components/ui";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";

export interface GalleryPreviewSectionProps {
  readonly items: readonly GalleryItem[];
}

export function GalleryPreviewSection({ items }: GalleryPreviewSectionProps) {
  const previewItems = items.slice(0, 5);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [erroredSrcs, setErroredSrcs] = useState<Record<string, boolean>>({});
  const tGallery = useTranslations("gallery");
  const tMedia = useTranslations("media");
  const tAcc = useTranslations("accessibility");

  if (previewItems.length === 0) {
    return null;
  }

  return (
    <section className="section-space bg-[var(--color-surface)]/55">
      <Container>
        <SectionHeading
          eyebrow={tGallery("eyebrow")}
          title={tGallery("page.previewTitle")}
          description={tGallery("page.previewDescription")}
          alignment="split"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {previewItems.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-7 aspect-[16/10]"
                : idx === 1
                  ? "lg:col-span-5 aspect-[4/3] lg:aspect-[16/11]"
                  : "lg:col-span-4 aspect-[4/3]";

            const localized = resolveGalleryItemCopy(item, tGallery, tMedia);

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
                    erroredSrcs[item.src] &&
                    (item.fallbackSrc ?? "/images/gallery/zep-interior-limestone.jpg") !==
                      item.src
                      ? (item.fallbackSrc ?? "/images/gallery/zep-interior-limestone.jpg")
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
                    const fallback =
                      item.fallbackSrc ?? "/images/gallery/zep-interior-limestone.jpg";
                    if (fallback !== item.src) {
                      setErroredSrcs((prev) => ({ ...prev, [item.src]: true }));
                    }
                  }}
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#20211F]/80 via-transparent to-transparent opacity-85 transition-opacity sm:opacity-70 sm:group-hover:opacity-95"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#F4F1EA]">
                  <div>
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#C7A982]">
                      {localized.category}
                    </p>
                    <p className="mt-1 font-display text-xl sm:text-2xl">
                      {localized.title}
                    </p>
                    <span className="sr-only">{tAcc("openInLightbox")}</span>
                  </div>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[rgba(244,241,234,0.3)] bg-[#20211F]/60">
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
            variant="outline"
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
