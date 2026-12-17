import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  ensureGsapRegistered,
  MOTION_DURATIONS,
  MOTION_EASES,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Editorial reveal animation powered by GSAP + ScrollTrigger with clean
 * gsap.context() scoping and reduced-motion accessibility.
 */
export function RevealText({
  children,
  delay = 0,
  duration = MOTION_DURATIONS.reveal,
  y = 24,
  once = true,
  className,
  as: Component = "div",
}) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = containerRef.current;
    if (!element || prefersReducedMotion) {
      return;
    }

    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(element, {
        y,
        opacity: 0,
        duration,
        delay,
        ease: MOTION_EASES.out,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once,
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [delay, duration, once, prefersReducedMotion, y]);

  return (
    <Component
      ref={containerRef}
      className={cn("will-change-transform", className)}
    >
      {children}
    </Component>
  );
}
