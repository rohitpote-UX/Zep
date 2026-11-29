"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  ensureGsapRegistered,
  MOTION_DURATIONS,
  MOTION_EASES,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export type RevealDirection = "up" | "down" | "left" | "right" | "center";

export interface ImageRevealProps {
  readonly src: string;
  readonly alt: string;
  readonly aspectRatio?: string;
  readonly objectPosition?: string;
  readonly priority?: boolean;
  readonly revealDirection?: RevealDirection;
  readonly sizes?: string;
  readonly caption?: string;
  readonly blurDataURL?: string;
  readonly fallbackSrc?: string;
  readonly interactiveCursor?: boolean;
  readonly className?: string;
}

const CLIP_FROM: Record<RevealDirection, string> = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
  center: "inset(8% 8% 8% 8%)",
};

/**
 * Ratio-locked responsive next/image reveal using GPU-friendly clip-path
 * transitions and zero layout shift.
 */
export function ImageReveal({
  src,
  alt,
  aspectRatio = "16 / 10",
  objectPosition = "center",
  priority = false,
  revealDirection = "up",
  sizes = "(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 50vw",
  caption,
  blurDataURL,
  fallbackSrc,
  interactiveCursor = false,
  className,
}: ImageRevealProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const activeSrc =
    erroredSrc === src && fallbackSrc && fallbackSrc !== src ? fallbackSrc : src;

  useEffect(() => {
    const frame = frameRef.current;
    const imageWrap = imageWrapRef.current;
    if (!frame || !imageWrap || prefersReducedMotion) {
      return;
    }

    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: frame,
          start: "top 86%",
          once: true,
        },
      });

      timeline
        .from(frame, {
          clipPath: CLIP_FROM[revealDirection],
          duration: MOTION_DURATIONS.cinematic,
          ease: MOTION_EASES.cinematic,
          clearProps: "clipPath",
        })
        .from(
          imageWrap,
          {
            scale: 1.07,
            duration: MOTION_DURATIONS.cinematic * 1.1,
            ease: MOTION_EASES.out,
            clearProps: "transform",
          },
          0
        );
    }, wrapperRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion, revealDirection]);

  return (
    <figure ref={wrapperRef} className={cn("w-full", className)}>
      <div
        ref={frameRef}
        data-cursor={interactiveCursor ? "view" : undefined}
        style={{ aspectRatio }}
        className="relative w-full overflow-hidden bg-[var(--color-surface)]"
      >
        <div ref={imageWrapRef} className="relative h-full w-full">
          <Image
            src={activeSrc}
            alt={alt}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes={sizes}
            placeholder={blurDataURL && activeSrc === src ? "blur" : undefined}
            blurDataURL={activeSrc === src ? blurDataURL : undefined}
            onError={() => {
              if (fallbackSrc && activeSrc !== fallbackSrc) {
                setErroredSrc(src);
              }
            }}
            style={{ objectPosition }}
            className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-xs tracking-[0.06em] text-[var(--color-muted-ink)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
