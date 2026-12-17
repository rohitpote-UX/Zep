import { useLocale, useTranslations } from "use-intl";
import { useLocation } from "react-router";
import { localizePath } from "@/lib/seo/metadata";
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
  "/construction-company-in-karad",
];

function isKnownLocalizedPath(pathname) {
  if (pathname === "/") {
    return true;
  }
  return KNOWN_APP_PREFIXES.some(
    (prefix) =>
      prefix !== "/" &&
      (pathname === prefix || pathname.startsWith(`${prefix}/`)),
  );
}

/**
 * Minimal header language toggle reusing existing header link typography
 * and active underline styling without adding height or extra rows.
 */
export function LanguageSwitcher({ className }) {
  const activeLocale = useLocale();
  const { pathname } = useLocation();
  const tAcc = useTranslations("accessibility");

  const handleSelectLocale = (targetLocale) => {
    if (targetLocale === activeLocale) {
      return;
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

    // Use a full page load so the prerendered page for the other language
    // (lang attribute, messages, GSAP measurements) starts clean.
    const localizedPath = localizePath(baseTarget, targetLocale);
    const targetHref = `${localizedPath}${querySuffix}${hashSuffix}`;

    if (typeof window !== "undefined") {
      const absoluteTarget = new URL(
        targetHref,
        window.location.origin,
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
        className,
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
            : "text-[var(--color-ink)] hover:text-[var(--color-terracotta-ink)]",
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
            : "text-[var(--color-ink)] hover:text-[var(--color-terracotta-ink)]",
        )}
      >
        मराठी
      </button>
    </div>
  );
}
