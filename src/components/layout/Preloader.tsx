"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Building2,
  Compass,
  HardHat,
  Layers,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/data/mock/company";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, MOTION_EASES } from "@/lib/motion";
import { isPlaceholderValue } from "@/lib/utils";
import {
  PRELOADER_MAX_DURATION_MS,
  PRELOADER_SESSION_KEY,
} from "@/lib/constants";

const PRELOADER_ICONS = [
  { Icon: Compass, label: "Planning" },
  { Icon: Ruler, label: "Precision" },
  { Icon: Layers, label: "Structure" },
  { Icon: Building2, label: "Architecture" },
  { Icon: HardHat, label: "Execution" },
  { Icon: ShieldCheck, label: "Quality" },
] as const;

/**
 * The intro plays once per browser session and only on the home page, so
 * visitors opening an inner page (or returning) never wait on it.
 */
function shouldPlayPreloader(): boolean {
  try {
    const path = window.location.pathname.replace(/\/+$/, "");
    const isHome = path === "" || path === "/mr";
    return isHome && window.sessionStorage.getItem(PRELOADER_SESSION_KEY) !== "1";
  } catch {
    return false;
  }
}

function markPreloaderSeen(): void {
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
  } catch {
    // Storage may be blocked (private mode); the intro simply won't repeat-guard.
  }
}

function clearBootVeil(): void {
  if (typeof document !== "undefined") {
    delete document.documentElement.dataset.zepPreloader;
  }
}

export function Preloader() {
  const tCommon = useTranslations("common");
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const counterElRef = useRef<HTMLSpanElement | null>(null);
  const hasStartedRef = useRef<boolean>(false);

  useEffect(() => {
    if (hasStartedRef.current) {
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      if (prefersReducedMotion || !shouldPlayPreloader()) {
        clearBootVeil();
        return;
      }
      hasStartedRef.current = true;
      markPreloaderSeen();
      clearBootVeil();
      setVisible(true);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const overlay = overlayRef.current;
    const logo = logoRef.current;
    const bar = barRef.current;
    if (!overlay || !logo || !bar) {
      clearBootVeil();
      return;
    }

    const gsap = ensureGsapRegistered();
    const counter = { value: 1 };

    // Safety failsafe: never hold visitors longer than the max intro time
    const safetyTimeout = window.setTimeout(() => {
      clearBootVeil();
      setVisible(false);
    }, PRELOADER_MAX_DURATION_MS);

    const ctx = gsap.context(() => {
      const vLines = overlay.querySelectorAll("[data-grid-v]");
      const hLines = overlay.querySelectorAll("[data-grid-h]");
      const iconNodes = overlay.querySelectorAll("[data-preloader-icon]");
      const cornerMarks = overlay.querySelectorAll("[data-corner-mark]");

      const timeline = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimeout);
          clearBootVeil();
          setVisible(false);
        },
      });

      timeline
        // Architectural grid lines draw across the canvas
        .fromTo(
          vLines,
          { scaleY: 0, opacity: 0 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: MOTION_EASES.out,
          },
          0
        )
        .fromTo(
          hLines,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: MOTION_EASES.out,
          },
          0.05
        )
        .fromTo(
          cornerMarks,
          { opacity: 0, scale: 0.6 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: MOTION_EASES.out,
          },
          0.1
        )
        // Brand emblem & title entrance
        .fromTo(
          logo,
          { opacity: 0, scale: 0.94, y: 12 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.65,
            ease: MOTION_EASES.out,
          },
          0.12
        )
        // Sequential construction discipline icons
        .fromTo(
          iconNodes,
          { opacity: 0, y: 10, scale: 0.88 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.35,
            stagger: 0.12,
            ease: MOTION_EASES.out,
          },
          0.25
        )
        // Short 1 to 100 counting sequence
        .to(
          counter,
          {
            value: 100,
            duration: 1.4,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterElRef.current) {
                counterElRef.current.textContent = String(
                  Math.min(100, Math.max(1, Math.round(counter.value)))
                ).padStart(2, "0");
              }
            },
          },
          0
        )
        // Synced architectural progress line
        .fromTo(
          bar,
          { scaleX: 0.01 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: "power2.inOut",
          },
          0
        )
        // Cinematic upward curtain reveal at 100%
        .to(
          overlay,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.6,
            ease: MOTION_EASES.cinematic,
          },
          1.45
        );
    }, overlayRef);

    return () => {
      window.clearTimeout(safetyTimeout);
      ctx.revert();
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[var(--z-preloader)] flex flex-col justify-between overflow-hidden bg-[#20211F] px-[var(--page-gutter)] py-7 text-[#F4F1EA] sm:py-9"
    >
      {/* Subtle Blueprint Micro-Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F4F1EA 1px, transparent 1px), linear-gradient(to bottom, #F4F1EA 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Animated Structural Grid Lines */}
      <div className="pointer-events-none absolute inset-0">
        <div
          data-grid-v
          className="absolute top-0 bottom-0 left-[12%] w-px origin-top bg-[#F4F1EA]/12"
        />
        <div
          data-grid-v
          className="absolute top-0 bottom-0 left-[38%] hidden w-px origin-bottom bg-[#C7A982]/15 md:block"
        />
        <div
          data-grid-v
          className="absolute top-0 bottom-0 right-[38%] hidden w-px origin-top bg-[#C7A982]/15 md:block"
        />
        <div
          data-grid-v
          className="absolute top-0 bottom-0 right-[12%] w-px origin-bottom bg-[#F4F1EA]/12"
        />
        <div
          data-grid-h
          className="absolute inset-x-0 top-[22%] h-px origin-left bg-[#F4F1EA]/10"
        />
        <div
          data-grid-h
          className="absolute inset-x-0 bottom-[24%] h-px origin-right bg-[#F4F1EA]/10"
        />
      </div>

      {/* Architectural Corner Registration Marks */}
      <span
        data-corner-mark
        className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#C7A982]/60 sm:top-6 sm:left-6"
      />
      <span
        data-corner-mark
        className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-[#C7A982]/60 sm:top-6 sm:right-6"
      />
      <span
        data-corner-mark
        className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#C7A982]/60 sm:bottom-6 sm:left-6"
      />
      <span
        data-corner-mark
        className="pointer-events-none absolute right-4 bottom-4 h-4 w-4 border-r border-b border-[#C7A982]/60 sm:right-6 sm:bottom-6"
      />

      {/* Top Architectural Header Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#F4F1EA]/10 pb-4 text-[0.6875rem] uppercase tracking-[0.2em] text-[#B9B1A3]">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C7A982]" />
          <span>{COMPANY_CONFIG.name}</span>
        </div>
        <span>
          {isPlaceholderValue(COMPANY_CONFIG.location.city)
            ? tCommon("regionFallback")
            : COMPANY_CONFIG.location.city}
        </span>
      </div>

      {/* Center Emblem + Architectural Icons */}
      <div
        ref={logoRef}
        className="relative z-10 mx-auto flex flex-col items-center gap-6 text-center"
      >
        <div className="relative flex h-20 w-20 items-center justify-center border border-[#C7A982]/40 bg-[#20211F]/90 shadow-[0_0_40px_rgba(199,169,130,0.08)]">
          <svg
            width="44"
            height="44"
            viewBox="0 0 32 32"
            fill="none"
            className="text-[#F4F1EA]"
          >
            <rect
              x="1"
              y="1"
              width="30"
              height="30"
              stroke="#997C59"
              strokeWidth="1.2"
            />
            <path
              d="M8.5 10H23.5L8.5 22H23.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="square"
            />
          </svg>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-display text-3xl tracking-[-0.02em] sm:text-5xl">
            {COMPANY_CONFIG.name}
          </span>
          <span className="text-[0.6875rem] uppercase tracking-[0.26em] text-[#C7A982]">
            {tCommon("preloaderTagline")}
          </span>
        </div>

        {/* Construction & Engineering Discipline Icons */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {PRELOADER_ICONS.map(({ Icon, label }) => (
            <div
              key={label}
              data-preloader-icon
              className="flex items-center gap-1.5 border border-[#F4F1EA]/12 bg-[#F4F1EA]/[0.03] px-2.5 py-1.5 backdrop-blur-xs"
            >
              <Icon className="h-3.5 w-3.5 text-[#C7A982]" strokeWidth={1.35} />
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-[#B9B1A3] sm:inline">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 1-100 Counter & Progress Datum */}
      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-end justify-between gap-4">
          <span className="pb-1 text-[0.6875rem] uppercase tracking-[0.2em] text-[#B9B1A3]">
            {tCommon("preloaderStatus")}
          </span>
          <div className="flex items-baseline gap-1">
            <span
              ref={counterElRef}
              className="font-display text-5xl leading-none tracking-[-0.03em] text-[#F4F1EA] tabular-nums sm:text-6xl"
            >
              01
            </span>
            <span className="font-mono text-sm text-[#C7A982]">%</span>
          </div>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-[rgba(244,241,234,0.14)]">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#C7A982]"
            style={{ transform: "scaleX(0.01)" }}
          />
        </div>
      </div>
    </div>
  );
}
