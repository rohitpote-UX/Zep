"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/motion";

interface SmoothScrollProviderProps {
  readonly children: React.ReactNode;
}

/**
 * Coordinates Lenis smooth scrolling on desktop pointers with GSAP ScrollTrigger.
 * Disabled automatically for reduced-motion users and coarse touch pointers to
 * preserve native mobile scroll performance on mid-range devices.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const gsap = ensureGsapRegistered();

    if (prefersReducedMotion || typeof window === "undefined") {
      return;
    }

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarsePointer) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleLenisScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.off("scroll", handleLenisScroll);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}
