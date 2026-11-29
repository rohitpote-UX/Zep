"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type CursorVariant = "default" | "link" | "button" | "view" | "hidden";

/**
 * Desktop-only architectural pointer enhancement.
 * Never activates on touch devices or reduced-motion environments, and never
 * hides the native cursor over form controls, disabled elements, or text selection.
 */
export function CustomCursor() {
  const tCommon = useTranslations("common");
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);
  const visibleRef = useRef(false);
  const variantRef = useRef<CursorVariant>("default");

  const enabled = isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("zep-custom-cursor-active");
      return;
    }

    const resolveCursorVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) {
        return "default";
      }

      if (
        target.closest(
          'input, textarea, select, [contenteditable="true"], [disabled], [aria-disabled="true"]'
        )
      ) {
        return "hidden";
      }

      const customTarget = target.closest<HTMLElement>("[data-cursor]");
      const explicitMode = customTarget?.dataset.cursor;
      if (explicitMode === "view") {
        return "view";
      }
      if (explicitMode === "button") {
        return "button";
      }
      if (explicitMode === "link") {
        return "link";
      }

      if (target.closest("button, [role='button']")) {
        return "button";
      }
      if (target.closest("a")) {
        return "link";
      }

      return "default";
    };

    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;

      const dx = targetPos.current.x - ringPos.current.x;
      const dy = targetPos.current.y - ringPos.current.y;

      ringPos.current.x += dx * 0.18;
      ringPos.current.y += dy * 0.18;

      if (dot) {
        dot.style.transform = `translate3d(${targetPos.current.x}px, ${targetPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ring) {
        ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(animate);
    };

    const ensureAnimating = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      targetPos.current.x = event.clientX;
      targetPos.current.y = event.clientY;
      ensureAnimating();
      if (!visibleRef.current) {
        visibleRef.current = true;
        document.documentElement.classList.add("zep-custom-cursor-active");
        setIsVisible(true);
      }
      const nextVariant = resolveCursorVariant(event.target);
      if (variantRef.current !== nextVariant) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    const handleTouchStart = () => {
      visibleRef.current = false;
      document.documentElement.classList.remove("zep-custom-cursor-active");
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    return () => {
      document.documentElement.classList.remove("zep-custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchstart", handleTouchStart);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  const hidden = !isVisible || variant === "hidden";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[var(--z-cursor)] transition-opacity duration-200",
        hidden ? "opacity-0" : "opacity-100"
      )}
    >
      {/* Inner Precision Dot */}
      <div
        ref={dotRef}
        className={cn(
          "fixed top-0 left-0 rounded-full bg-[var(--color-accent)] transition-[width,height,opacity] duration-200",
          variant === "view" ? "h-0 w-0 opacity-0" : "h-1.5 w-1.5 opacity-100"
        )}
      />

      {/* Outer Architectural Ring */}
      <div
        ref={ringRef}
        className={cn(
          "fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-[var(--ease-out)]",
          variant === "default" && "h-8 w-8 border-[var(--color-ink)]/35",
          variant === "link" && "h-11 w-11 border-[var(--color-accent)]",
          variant === "button" &&
            "h-12 w-12 border-[var(--color-accent)] bg-[var(--color-accent)]/12",
          variant === "view" &&
            "h-16 w-16 border-[#F4F1EA]/70 bg-[#20211F]/85 text-[#F4F1EA] backdrop-blur-xs"
        )}
      >
        {variant === "view" ? (
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.2em]">
            {tCommon("view")}
          </span>
        ) : null}
      </div>
    </div>
  );
}
