import { useMediaQuery } from "./useMediaQuery";

/**
 * Returns true when the user has enabled prefers-reduced-motion: reduce.
 */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}
