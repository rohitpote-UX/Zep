"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Film, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { resolveGalleryItemCopy } from "@/i18n/mappings";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { GalleryItem } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { MOTION_EASES } from "@/lib/motion";

export interface GalleryLightboxProps {
  readonly items: readonly GalleryItem[];
  readonly activeIndex: number | null;
  readonly onClose: () => void;
  readonly onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const tGallery = useTranslations("gallery");
  const tProjects = useTranslations("projects");
  const tMedia = useTranslations("media");
  const tAcc = useTranslations("accessibility");

  const [closeBtnEl, setCloseBtnEl] = useState<HTMLButtonElement | null>(null);
  const [dialogEl, setDialogEl] = useState<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : undefined;

  const handlePrevious = useCallback(() => {
    if (activeIndex === null || items.length <= 1) {
      return;
    }
    const prevIndex = (activeIndex - 1 + items.length) % items.length;
    onChangeIndex(prevIndex);
  }, [activeIndex, items.length, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null || items.length <= 1) {
      return;
    }
    const nextIndex = (activeIndex + 1) % items.length;
    onChangeIndex(nextIndex);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousActiveElement = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    if (closeBtnEl) {
      closeBtnEl.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrevious();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
        return;
      }
      if (event.key === "Tab" && dialogEl) {
        const focusables = Array.from(
          dialogEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) {
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) {
          return;
        }
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (
        previousActiveElement &&
        typeof previousActiveElement.focus === "function"
      ) {
        previousActiveElement.focus();
      }
    };
  }, [closeBtnEl, dialogEl, handleNext, handlePrevious, isOpen, onClose]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartX.current = touch ? touch.clientX : null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      return;
    }
    const touch = event.changedTouches[0];
    if (!touch) {
      return;
    }
    const deltaX = touch.clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        handlePrevious();
      } else {
        handleNext();
      }
    }
  };

  const localized = currentItem
    ? resolveGalleryItemCopy(currentItem, tGallery, tMedia)
    : null;

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && localized ? (
        <motion.div
          ref={setDialogEl}
          role="dialog"
          aria-modal="true"
          aria-label={tAcc("galleryViewerDialog", { title: localized.title })}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[var(--z-overlay)] flex flex-col justify-between bg-[#20211F]/96 px-4 py-5 text-[#F4F1EA] backdrop-blur-md sm:px-8 sm:py-7"
        >
          {/* Top Controls */}
          <div className="flex items-center justify-between gap-4 border-b border-[rgba(244,241,234,0.14)] pb-4">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#B9B1A3]">
              <span className="font-mono text-[#F4F1EA]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>{localized.category}</span>
            </div>

            <button
              ref={setCloseBtnEl}
              type="button"
              onClick={onClose}
              aria-label={tAcc("closeGalleryViewer")}
              className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(244,241,234,0.22)] text-[#F4F1EA] transition-colors hover:border-[#997C59] hover:text-[#997C59]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Media Stage */}
          <div className="relative my-auto flex flex-1 items-center justify-center py-4 sm:py-6">
            {items.length > 1 ? (
              <button
                type="button"
                onClick={handlePrevious}
                aria-label={tAcc("previousImage")}
                className="absolute left-0 z-10 hidden h-12 w-12 items-center justify-center border border-[rgba(244,241,234,0.2)] bg-[#20211F]/70 text-[#F4F1EA] transition-colors hover:border-[#997C59] hover:text-[#997C59] md:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
            ) : null}

            <motion.div
              key={currentItem.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.3,
                ease: MOTION_EASES.framerOut,
              }}
              className="relative flex max-h-[68dvh] w-full max-w-5xl items-center justify-center overflow-hidden bg-[#171816]"
            >
              {currentItem.mediaType === "video" && currentItem.videoSrc ? (
                <video
                  controls
                  playsInline
                  poster={currentItem.src}
                  preload="metadata"
                  className="max-h-[68dvh] w-full object-contain"
                >
                  <source src={currentItem.videoSrc} type="video/mp4" />
                </video>
              ) : (
                <div className="relative aspect-[16/10] max-h-[68dvh] w-full">
                  <Image
                    src={currentItem.src}
                    alt={localized.caption}
                    fill
                    priority
                    sizes="95vw"
                    className="object-contain"
                  />
                  {currentItem.mediaType === "video" ? (
                    <div className="absolute right-4 bottom-4 inline-flex items-center gap-2 border border-[rgba(244,241,234,0.25)] bg-[#20211F]/85 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[#C7A982]">
                      <Film className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{tGallery("page.videoAwaiting")}</span>
                    </div>
                  ) : null}
                </div>
              )}
            </motion.div>

            {items.length > 1 ? (
              <button
                type="button"
                onClick={handleNext}
                aria-label={tAcc("nextImage")}
                className="absolute right-0 z-10 hidden h-12 w-12 items-center justify-center border border-[rgba(244,241,234,0.2)] bg-[#20211F]/70 text-[#F4F1EA] transition-colors hover:border-[#997C59] hover:text-[#997C59] md:inline-flex"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
            ) : null}
          </div>

          {/* Caption & Mobile Navigation Controls */}
          <div className="flex flex-col gap-4 border-t border-[rgba(244,241,234,0.14)] pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-2xl text-[#F4F1EA]">
                {localized.title}
              </p>
              <p className="mt-1 text-sm text-[#B9B1A3]">
                {localized.caption}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              {currentItem.projectSlug ? (
                <Link
                  href={`${SITE_ROUTES.projects}/${currentItem.projectSlug}`}
                  onClick={onClose}
                  className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A982] hover:text-[#F4F1EA]"
                >
                  <span>{tProjects("actions.viewProject")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              ) : null}

              {items.length > 1 ? (
                <div className="flex items-center gap-2 md:hidden">
                  <button
                    type="button"
                    onClick={handlePrevious}
                    aria-label={tAcc("previousImage")}
                    className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(244,241,234,0.22)] text-[#F4F1EA]"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={tAcc("nextImage")}
                    className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(244,241,234,0.22)] text-[#F4F1EA]"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
