"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { GripVertical } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface BeforeAfterSliderProps {
  readonly beforeSrc: string;
  readonly beforeAlt: string;
  readonly beforeLabel: string;
  readonly afterSrc: string;
  readonly afterAlt: string;
  readonly afterLabel: string;
  readonly caption?: string;
  readonly beforeBlurDataURL?: string;
  readonly afterBlurDataURL?: string;
  readonly className?: string;
}

/**
 * Keyboard- and pointer-accessible before/after architectural comparison slider
 * showing ZEP's 3D Concept Design side-by-side against the finished built home.
 */
export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  beforeLabel,
  afterSrc,
  afterAlt,
  afterLabel,
  caption,
  beforeBlurDataURL,
  afterBlurDataURL,
  className,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState<number>(52);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, Math.round(pct))));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.buttons === 0 && event.pointerType === "mouse") return;
    updateFromClientX(event.clientX);
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        className="relative aspect-[16/10] w-full touch-pan-y overflow-hidden border border-[var(--color-line)] bg-[#20211F] select-none"
      >
        {/* Base Layer: Built Real Photography */}
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          loading="lazy"
          placeholder={afterBlurDataURL ? "blur" : undefined}
          blurDataURL={afterBlurDataURL}
          sizes="(max-width: 1023px) 100vw, 55vw"
          className="object-cover object-center"
        />

        {/* Overlay Clipped Layer: 3D Concept Render */}
        <div
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0 overflow-hidden"
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            loading="lazy"
            placeholder={beforeBlurDataURL ? "blur" : undefined}
            blurDataURL={beforeBlurDataURL}
            sizes="(max-width: 1023px) 100vw, 55vw"
            className="object-cover object-center"
          />
        </div>

        {/* Left & Right Corner Badges */}
        <span className="pointer-events-none absolute top-3 left-3 z-10 border border-[#D5DBF0]/40 bg-[var(--color-dusk)]/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F4F1EA] backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 z-10 border border-[var(--color-basalt-green)] bg-[var(--color-basalt-green)]/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F4F1EA] backdrop-blur-sm">
          {afterLabel}
        </span>

        {/* Divider Line & Thumb */}
        <div
          aria-hidden="true"
          style={{ left: `${position}%` }}
          className={cn(
            "pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2 flex flex-col items-center justify-center",
            !prefersReducedMotion && "transition-[left] duration-75 ease-out"
          )}
        >
          <div className="h-full w-0.5 bg-[#F4F1EA] shadow-[0_0_8px_rgba(32,33,31,0.65)]" />
          <div className="absolute flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F4F1EA] bg-[var(--color-terracotta-ink)] text-[#F4F1EA] shadow-lg">
            <GripVertical className="h-4 w-4" strokeWidth={1.75} />
          </div>
        </div>

        {/* Accessible Range Control Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`${beforeLabel} / ${afterLabel}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="sr-only focus:not-sr-only focus:absolute focus:bottom-3 focus:left-1/2 focus:z-20 focus:-translate-x-1/2 focus:bg-[#20211F] focus:px-3 focus:py-1 focus:text-[#F4F1EA]"
        />
      </div>

      {caption ? (
        <p className="text-xs text-[var(--color-muted-ink)]">{caption}</p>
      ) : null}
    </div>
  );
}
