import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const MOTION_DURATIONS = {
  fast: 0.25,
  normal: 0.45,
  reveal: 0.7,
  cinematic: 1.0,
  pageTransition: 0.52,
};

export const MOTION_EASES = {
  out: "power3.out",
  softOut: "power2.out",
  cinematic: "expo.inOut",
  framerOut: [0.22, 1, 0.36, 1],
  framerInOut: [0.87, 0, 0.13, 1],
};

export const MOTION_STAGGER = {
  tight: 0.08,
  default: 0.1,
  editorial: 0.12,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
};

let gsapRegistered = false;

/**
 * Registers GSAP plugins strictly once on the client to prevent duplicate
 * registrations or memory leaks across route mounts.
 */
export function ensureGsapRegistered() {
  if (typeof window !== "undefined" && !gsapRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    gsapRegistered = true;
  }
  return gsap;
}

export { gsap, ScrollTrigger };
