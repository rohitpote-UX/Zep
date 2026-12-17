import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_DURATIONS, MOTION_EASES } from "@/lib/motion";

/**
 * Restrained route entrance transition using Framer Motion.
 * Keeps initial SSR paint immediately visible (no opacity: 0 LCP penalty)
 * and animates only subsequent client route changes.
 */
export function PageTransition({ children }) {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [initialPath] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    if (pathname !== initialPath) {
      const id = window.requestAnimationFrame(() => setHasNavigated(true));
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, [initialPath, pathname]);

  if (prefersReducedMotion || !hasNavigated) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION_DURATIONS.pageTransition,
        ease: MOTION_EASES.framerOut,
      }}
    >
      {children}
    </motion.div>
  );
}
