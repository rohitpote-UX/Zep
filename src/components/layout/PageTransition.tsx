"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_DURATIONS, MOTION_EASES } from "@/lib/motion";

export interface PageTransitionProps {
  readonly children: React.ReactNode;
}

/**
 * Restrained route entrance transition using Framer Motion.
 * Keeps initial SSR paint immediately visible (no opacity: 0 LCP penalty)
 * and animates only subsequent client route changes.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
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
