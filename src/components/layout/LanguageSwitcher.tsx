"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const KNOWN_APP_PREFIXES = [
  "/",
  "/about",
  "/projects",
  "/services",
  "/gallery",
  "/videos",
  "/blog",
  "/contact",
  "/careers",
  "/privacy-policy",
  "/terms",
] as const;

function isKnownLocalizedPath(pathname: string): boolean {
  if (pathname === "/") {
    return true;
  }
  return KNOWN_APP_PREFIXES.some(
    (prefix) =>
      prefix !== "/" && (pathname === prefix || pathname.startsWith(`${prefix}/`))
  );
}

export interface LanguageSwitcherProps {
  readonly className?: string;
}

/**
 * Minimal header language toggle reusing existing header link typography
 * and active underline styling without adding height or extra rows.
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const activeLocale = useLocale();
  const pathname = usePathname();
  const tAcc = useTranslations("accessibility");

  const handleSelectLocale = (targetLocale: "en" | "mr") => {
    if (targetLocale === activeLocale) {
      return;
    }

    if (typeof document !== "undefined") {
      document.cookie = `NEXT_LOCALE=${targetLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
      document.documentElement.lang = targetLocale;
    }

    const baseTarget = isKnownLocalizedPath(pathname) ? pathname : "/";
    let querySuffix = "";
    let hashSuffix = "";

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.delete("lang");
      const qs = params.toString();
      if (qs.length > 0) {
        querySuffix = `?${qs}`;
      }
      if (baseTarget === pathname && window.location.hash) {
        hashSuffix = window.location.hash;
      }
    }

    // Build explicit target URL without triggering next-intl's forced /en prefix
    // and use full document navigation so SSR <html lang>, metadata, and GSAP
    // ScrollTrigger measurements re-initialize cleanly for the new script/heights.
    const localizedPath =
      targetLocale === "mr"
        ? baseTarget === "/"
          ? "/mr"
          : `/mr${baseTarget}`
        : baseTarget;
    const targetHref = `${localizedPath}${querySuffix}${hashSuffix}`;

    if (typeof window !== "undefined") {
      const absoluteTarget = new URL(
        targetHref,
        window.location.origin
      ).toString();
      window.location.assign(absoluteTarget);
    }
  };

  return (
    <div
      role="group"
      aria-label={tAcc("languageSwitcher")}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--color-line)] bg-[var(--color-paper-translucent)] p-1 text-xs font-semibold tracking-[0.08em] shadow-sm backdrop-blur-sm",
        className
      )}
    >
      <button
        type="button"
        onClick={() => handleSelectLocale("en")}
        aria-pressed={activeLocale === "en"}
        aria-label={tAcc("switchToEnglish")}
        data-cursor="button"
        className={cn(
          "min-h-8 rounded-full px-2.5 py-1 uppercase transition-colors duration-[var(--duration-fast)]",
          activeLocale === "en"
            ? "bg-[var(--color-terracotta-ink)] text-[#F4F1EA]"
            : "text-[var(--color-ink)] hover:text-[var(--color-terracotta-ink)]"
        )}
      >
        EN
      </button>
      <span aria-hidden="true" className="text-[var(--color-line)] select-none">
        |
      </span>
      <button
        type="button"
        onClick={() => handleSelectLocale("mr")}
        aria-pressed={activeLocale === "mr"}
        aria-label={tAcc("switchToMarathi")}
        data-cursor="button"
        className={cn(
          "min-h-8 rounded-full px-2.5 py-1 transition-colors duration-[var(--duration-fast)]",
          activeLocale === "mr"
            ? "bg-[var(--color-terracotta-ink)] text-[#F4F1EA]"
            : "text-[var(--color-ink)] hover:text-[var(--color-terracotta-ink)]"
        )}
      >
        मराठी
      </button>
    </div>
  );
}
