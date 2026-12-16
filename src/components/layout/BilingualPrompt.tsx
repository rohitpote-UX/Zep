"use client";

import { useEffect, useState } from "react";
import { Languages, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const DISMISS_STORAGE_KEY = "zep_lang_prompt_dismissed_v1";
const SESSION_SHOWN_KEY = "zep_lang_prompt_shown_session_v1";
const SHOW_DELAY_MS = 3000;
const AUTO_HIDE_MS = 10000;
const HIDE_AFTER_SCROLL_PX = 900;

/**
 * Dismissible first-visit bilingual suggestion ("मराठीत पहा? / View in Marathi?")
 * mounted with fixed positioning so it produces zero layout shift (CLS = 0).
 */
export function BilingualPrompt() {
  const activeLocale = useLocale();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const tAcc = useTranslations("accessibility");
  const tPrompt = useTranslations("bilingualPrompt");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (activeLocale !== "en") {
      return;
    }
    try {
      const dismissed = window.localStorage.getItem(DISMISS_STORAGE_KEY);
      const shownThisSession = window.sessionStorage.getItem(SESSION_SHOWN_KEY);
      if (dismissed || shownThisSession) {
        return;
      }
    } catch {
      return;
    }

    // Appears after the intro, then quietly leaves on its own so it never
    // sits over the content while the visitor reads.
    let hideTimerId: number | undefined;
    const handleScroll = () => {
      if (window.scrollY > HIDE_AFTER_SCROLL_PX) {
        setVisible(false);
      }
    };
    const showTimerId = window.setTimeout(() => {
      setVisible(true);
      try {
        window.sessionStorage.setItem(SESSION_SHOWN_KEY, "1");
      } catch {
        // Ignore storage errors (private mode)
      }
      hideTimerId = window.setTimeout(() => setVisible(false), AUTO_HIDE_MS);
      window.addEventListener("scroll", handleScroll, { passive: true });
    }, SHOW_DELAY_MS);

    return () => {
      window.clearTimeout(showTimerId);
      window.clearTimeout(hideTimerId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [activeLocale]);

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_STORAGE_KEY, "1");
    } catch {
      // Ignore private browsing storage error cleanly
    }
  };

  const handleSwitchMarathi = () => {
    try {
      window.localStorage.setItem(DISMISS_STORAGE_KEY, "1");
      document.cookie =
        "NEXT_LOCALE=mr; Path=/; Max-Age=31536000; SameSite=Lax";
      document.documentElement.lang = "mr";
    } catch {
      // Ignore storage error cleanly
    }
    const basePath = pathname === "/" ? "/mr" : `/mr${pathname}`;
    const targetUrl = new URL(basePath, window.location.origin).toString();
    window.location.assign(targetUrl);
  };

  if (!visible || activeLocale !== "en") {
    return null;
  }

  return (
    <aside
      aria-label={tAcc("bilingualPromptLabel")}
      className={cn(
        "fixed bottom-20 left-4 right-4 z-[var(--z-floating)] max-w-md border border-[var(--color-marigold)]/55 bg-[#20211F]/95 px-4 py-3 text-[#F4F1EA] shadow-2xl backdrop-blur-md sm:right-auto sm:bottom-6 sm:left-6 sm:w-auto sm:max-w-lg",
        !prefersReducedMotion && "transition-opacity duration-300"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-marigold)] text-[#20211F]"
          >
            <Languages className="h-4.5 w-4.5" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#F4F1EA]">
              {tPrompt("title")}
            </p>
            <p className="text-xs text-[#D5DBF0]">
              {tPrompt("subtitle")}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleSwitchMarathi}
            data-cursor="button"
            className="min-h-10 border border-[var(--color-terracotta-ink)] bg-[var(--color-terracotta-ink)] px-3 py-1.5 text-xs font-semibold text-[#F4F1EA] transition-colors hover:bg-[#7D351A]"
          >
            {tPrompt("switchCta")}
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label={tPrompt("dismiss")}
            data-cursor="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/25 text-[#B9B1A3] transition-colors hover:border-[#F4F1EA] hover:text-[#F4F1EA]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </aside>
  );
}
