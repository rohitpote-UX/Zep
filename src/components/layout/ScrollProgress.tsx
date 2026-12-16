"use client";

import { useEffect, useRef } from "react";

/**
 * Thin terracotta→marigold bar at the very top that fills as the visitor
 * scrolls. Purely decorative (aria-hidden); updated with rAF, no re-renders.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) {
      return;
    }

    let frameId = 0;
    const update = () => {
      frameId = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    };
    const requestUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[calc(var(--z-header)+1)] h-[3px]"
    >
      <div
        ref={barRef}
        style={{ background: "var(--gradient-warm)", transform: "scaleX(0)" }}
        className="h-full origin-left"
      />
    </div>
  );
}
