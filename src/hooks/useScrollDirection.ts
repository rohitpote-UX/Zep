"use client";

import { useEffect, useRef, useState } from "react";
import { HEADER_SCROLL_THRESHOLD } from "@/lib/constants";

export type ScrollDirection = "up" | "down";

export interface ScrollState {
  readonly scrollY: number;
  readonly direction: ScrollDirection;
  readonly isScrolled: boolean;
}

/**
 * Tracks vertical scroll position and direction with hysteresis to prevent
 * jitter near the top of the viewport.
 */
export function useScrollDirection(
  threshold: number = HEADER_SCROLL_THRESHOLD
): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrollY: 0,
    direction: "up",
    isScrolled: false,
  });

  const lastScrollYRef = useRef<number>(0);
  const tickingRef = useRef<boolean>(false);

  useEffect(() => {
    const updateScrollState = () => {
      tickingRef.current = false;
      const currentY = Math.max(window.scrollY || window.pageYOffset || 0, 0);
      const previousY = lastScrollYRef.current;
      const delta = currentY - previousY;
      const isScrolled = currentY >= threshold;

      setState((prev) => {
        let nextDirection = prev.direction;
        if (currentY <= 12) {
          nextDirection = "up";
        } else if (delta > 6) {
          nextDirection = "down";
        } else if (delta < -6) {
          nextDirection = "up";
        }

        if (
          prev.scrollY === currentY &&
          prev.direction === nextDirection &&
          prev.isScrolled === isScrolled
        ) {
          return prev;
        }

        return {
          scrollY: currentY,
          direction: nextDirection,
          isScrolled,
        };
      });

      if (Math.abs(delta) > 6 || currentY <= 12) {
        lastScrollYRef.current = currentY;
      }
    };

    const handleScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(updateScrollState);
      }
    };

    const rafId = window.requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);

  return state;
}
