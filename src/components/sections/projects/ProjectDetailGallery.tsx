"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Expand } from "lucide-react";
import { ASSET_KEY_BY_SRC } from "@/i18n/mappings";
import type { GalleryItem, MediaAsset } from "@/lib/api/types";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";

export interface ProjectDetailGalleryProps {
  readonly projectTitle: string;
  readonly category: string;
  readonly images: readonly MediaAsset[];
}

export function ProjectDetailGallery({
  projectTitle,
  category,
  images,
}: ProjectDetailGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [erroredSrcs, setErroredSrcs] = useState<Record<string, boolean>>({});
  const tMedia = useTranslations("media");
  const tProjects = useTranslations("projects");
  const tAcc = useTranslations("accessibility");

  const getLocalizedAlt = (image: MediaAsset): string => {
    const assetKey = ASSET_KEY_BY_SRC[image.src];
    if (assetKey === "img-073") {
      return tProjects("items.zep-proj-01.renderCaption");
    }
    if (assetKey) {
      return tMedia(`altByAssetId.${assetKey}`);
    }
    return image.alt;
  };

  const lightboxItems: readonly GalleryItem[] = images.map((img, idx) => ({
    id: `${projectTitle}-img-${idx}`,
    category: "Architecture",
    tags: ["Architecture"],
    title: projectTitle,
    caption: getLocalizedAlt(img),
    mediaType: "image",
    src: img.src,
    width: img.width,
    height: img.height,
    isVerifiedCompanyAsset: false,
  }));

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {images.map((image, idx) => {
          const localizedAlt = getLocalizedAlt(image);
          return (
            <button
              key={`${image.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              data-cursor="view"
              aria-label={tAcc("inspectImage", { alt: localizedAlt })}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
            >
              <Image
                src={
                  erroredSrcs[image.src] &&
                  image.fallbackSrc &&
                  image.fallbackSrc !== image.src
                    ? image.fallbackSrc
                    : image.src
                }
                alt={localizedAlt}
                fill
                loading="lazy"
                sizes="(max-width: 767px) 100vw, 48vw"
                placeholder={
                  image.blurDataURL && !erroredSrcs[image.src] ? "blur" : undefined
                }
                blurDataURL={!erroredSrcs[image.src] ? image.blurDataURL : undefined}
                onError={() => {
                  if (image.fallbackSrc && image.fallbackSrc !== image.src) {
                    setErroredSrcs((prev) => ({ ...prev, [image.src]: true }));
                  }
                }}
                className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
              />
              <span className="sr-only">{category}</span>
              <span
                aria-hidden="true"
                className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center border border-[rgba(244,241,234,0.35)] bg-[#20211F]/70 text-[#F4F1EA]"
              >
                <Expand className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </button>
          );
        })}
      </div>

      <GalleryLightbox
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
