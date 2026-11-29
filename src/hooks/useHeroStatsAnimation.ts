"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";
import {
  formatHeroStatValue,
  heroStatsConfig,
  type HeroStat,
} from "@/data/hero-stats.config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/motion";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface UseHeroStatsAnimationOptions {
  readonly rootRef: RefObject<HTMLElement | null>;
  readonly valueRefs: RefObject<(HTMLSpanElement | null)[]>;
  readonly stats: readonly HeroStat[];
  readonly locale: string;
  readonly mediaQuery: string;
  readonly initialDelay?: number;
}

/**
 * Drives accessible GSAP ScrollTrigger count-up animations for HeroStats.
 * - Keeps SSR final HTML values intact while priming visual nodes to 1 before paint.
 * - Kills and resets overlapping timelines on rapid scroll, resize, route return,
 *   and locale change; shows final values immediately under reduced motion.
 */
export function useHeroStatsAnimation({
  rootRef,
  valueRefs,
  stats,
  locale,
  mediaQuery,
  initialDelay = 0,
}: UseHeroStatsAnimationOptions): void {
  const prefersReducedMotion = useReducedMotion();
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const preloaderObserverRef = useRef<MutationObserver | null>(null);
  const delayedStartRef = useRef<gsap.core.Tween | null>(null);

  const statSignature = stats
    .map((stat) => `${stat.id}:${stat.value}:${stat.decimals}:${stat.approved}`)
    .join("|");

  // Initialize starting visual number synchronously before browser paint
  // to avoid hydration mismatch and avoid flashing target numbers -> 1.
  useIsomorphicLayoutEffect(() => {
    if (stats.length === 0) {
      return;
    }

    const startValue = heroStatsConfig.animation.startValue;
    stats.forEach((stat, index) => {
      const node = valueRefs.current[index];
      if (!node) {
        return;
      }
      const nextValue = prefersReducedMotion ? stat.value : startValue;
      node.textContent = formatHeroStatValue(nextValue, stat.decimals);
    });
  }, [prefersReducedMotion, locale, statSignature]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || stats.length === 0) {
      return;
    }

    const setDisplayedValues = (useFinal: boolean) => {
      const base = heroStatsConfig.animation.startValue;
      stats.forEach((stat, index) => {
        const node = valueRefs.current[index];
        if (!node) {
          return;
        }
        node.textContent = formatHeroStatValue(
          useFinal ? stat.value : base,
          stat.decimals
        );
      });
    };

    if (prefersReducedMotion) {
      setDisplayedValues(true);
      return;
    }

    ensureGsapRegistered();

    let isDisposed = false;
    let hasPlayedOnce = false;
    let refreshRafId = 0;

    const killActiveSequence = () => {
      if (delayedStartRef.current) {
        delayedStartRef.current.kill();
        delayedStartRef.current = null;
      }
      if (activeTimelineRef.current) {
        activeTimelineRef.current.kill();
        activeTimelineRef.current = null;
      }
      if (preloaderObserverRef.current) {
        preloaderObserverRef.current.disconnect();
        preloaderObserverRef.current = null;
      }
    };

    const runTimeline = () => {
      if (isDisposed) {
        return;
      }

      killActiveSequence();

      const { duration, stagger, ease, startValue } = heroStatsConfig.animation;
      setDisplayedValues(false);

      const timeline = gsap.timeline();
      activeTimelineRef.current = timeline;

      stats.forEach((stat, index) => {
        const node = valueRefs.current[index];
        if (!node) {
          return;
        }

        const proxy = { value: startValue };

        timeline.to(
          proxy,
          {
            value: stat.value,
            duration,
            ease,
            onUpdate: () => {
              const targetNode = valueRefs.current[index];
              if (targetNode) {
                targetNode.textContent = formatHeroStatValue(
                  proxy.value,
                  stat.decimals
                );
              }
            },
          },
          index * stagger
        );
      });

      hasPlayedOnce = true;
    };

    const playWithPreloaderAwareness = (delaySeconds: number) => {
      if (isDisposed) {
        return;
      }

      killActiveSequence();
      setDisplayedValues(false);

      const startAfterPreloader = () => {
        if (isDisposed) {
          return;
        }
        if (delaySeconds > 0) {
          delayedStartRef.current = gsap.delayedCall(delaySeconds, runTimeline);
        } else {
          runTimeline();
        }
      };

      // On first desktop visit, wait until the opening preloader curtain exits
      // so visitors watch numbers animate cleanly rather than under the veil.
      if (
        typeof document !== "undefined" &&
        document.documentElement.dataset.zepPreloader === "active"
      ) {
        const observer = new MutationObserver(() => {
          if (document.documentElement.dataset.zepPreloader !== "active") {
            observer.disconnect();
            preloaderObserverRef.current = null;
            startAfterPreloader();
          }
        });
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-zep-preloader"],
        });
        preloaderObserverRef.current = observer;
        return;
      }

      startAfterPreloader();
    };

    const mm = gsap.matchMedia();

    mm.add(mediaQuery, () => {
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: root,
          start: "top 94%",
          end: "bottom 12%",
          invalidateOnRefresh: true,
          onEnter: () => {
            const delay = hasPlayedOnce ? 0 : initialDelay;
            playWithPreloaderAwareness(delay);
          },
          onEnterBack: () => {
            playWithPreloaderAwareness(0);
          },
          onLeave: () => {
            killActiveSequence();
            setDisplayedValues(false);
          },
          onLeaveBack: () => {
            killActiveSequence();
            setDisplayedValues(false);
          },
        });
      }, rootRef);

      refreshRafId = window.requestAnimationFrame(() => {
        if (!isDisposed) {
          ScrollTrigger.refresh();
        }
      });

      return () => {
        window.cancelAnimationFrame(refreshRafId);
        killActiveSequence();
        ctx.revert();
      };
    });

    const handleVisibilityChange = () => {
      if (
        !isDisposed &&
        document.visibilityState === "visible" &&
        activeTimelineRef.current &&
        activeTimelineRef.current.paused()
      ) {
        activeTimelineRef.current.resume();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isDisposed = true;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.cancelAnimationFrame(refreshRafId);
      killActiveSequence();
      mm.revert();
    };
  }, [initialDelay, locale, mediaQuery, prefersReducedMotion, rootRef, statSignature, stats, valueRefs]);
}
