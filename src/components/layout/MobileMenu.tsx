"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Film,
  Hammer,
  Home,
  Images,
  Info,
  PhoneCall,
  X,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { zepContact } from "@/data/zep";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import type { CompanyConfig } from "@/lib/api/types";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  FOOTER_LEGAL_ITEMS,
  PRIMARY_NAV_ITEMS,
  SITE_ROUTES,
} from "@/lib/constants";
import { ensureGsapRegistered, gsap } from "@/lib/motion";
import {
  buildSafeMailtoHref,
  buildSafeTelHref,
  cn,
  isPlaceholderValue,
  isRouteActive,
} from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavKey =
  | "home"
  | "about"
  | "projects"
  | "services"
  | "gallery"
  | "videos"
  | "blog"
  | "contact";

type LegalNavKey = "careers" | "privacyPolicy" | "terms";

const NAV_KEY_BY_HREF: Record<string, NavKey> = {
  [SITE_ROUTES.home]: "home",
  [SITE_ROUTES.about]: "about",
  [SITE_ROUTES.projects]: "projects",
  [SITE_ROUTES.services]: "services",
  [SITE_ROUTES.gallery]: "gallery",
  [SITE_ROUTES.videos]: "videos",
  [SITE_ROUTES.blog]: "blog",
  [SITE_ROUTES.contact]: "contact",
};

const LEGAL_KEY_BY_HREF: Record<string, LegalNavKey> = {
  [SITE_ROUTES.careers]: "careers",
  [SITE_ROUTES.privacyPolicy]: "privacyPolicy",
  [SITE_ROUTES.terms]: "terms",
};

interface RouteMediaPreview {
  readonly src: string;
  readonly alt: string;
}

const PREVIEW_MEDIA_BY_KEY: Record<NavKey, RouteMediaPreview> = {
  home: {
    src: ZEP_MEDIA_BY_ID["img-037"].src,
    alt: ZEP_MEDIA_BY_ID["img-037"].alt,
  },
  about: {
    src: ZEP_MEDIA_BY_ID["img-014"].src,
    alt: ZEP_MEDIA_BY_ID["img-014"].alt,
  },
  projects: {
    src: ZEP_MEDIA_BY_ID["img-037"].src,
    alt: ZEP_MEDIA_BY_ID["img-037"].alt,
  },
  services: {
    src: ZEP_MEDIA_BY_ID["img-103"].src,
    alt: ZEP_MEDIA_BY_ID["img-103"].alt,
  },
  gallery: {
    src: ZEP_MEDIA_BY_ID["img-111"].src,
    alt: ZEP_MEDIA_BY_ID["img-111"].alt,
  },
  videos: {
    src: ZEP_MEDIA_BY_ID["img-108"].src,
    alt: ZEP_MEDIA_BY_ID["img-108"].alt,
  },
  blog: {
    src: ZEP_MEDIA_BY_ID["img-080"].src,
    alt: ZEP_MEDIA_BY_ID["img-080"].alt,
  },
  contact: {
    src: ZEP_MEDIA_BY_ID["img-019"].src,
    alt: ZEP_MEDIA_BY_ID["img-019"].alt,
  },
};

const NAV_ICON_BY_KEY = {
  home: Home,
  about: Info,
  projects: Building2,
  services: Hammer,
  gallery: Images,
  videos: Film,
  blog: BookOpen,
  contact: PhoneCall,
} as const;

const SHUTTER_PILLAR_COUNT = 5;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface MobileMenuProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly company?: CompanyConfig | null;
}

export function MobileMenu({ isOpen, onClose, company }: MobileMenuProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const tNav = useTranslations("navigation");
  const tAcc = useTranslations("accessibility");
  const tFooter = useTranslations("footer");
  const tCommon = useTranslations("common");

  const [isRendered, setIsRendered] = useState(isOpen);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ambientRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  if (isOpen && !isRendered) {
    setIsRendered(true);
  }

  // Prime shutter pillars above the viewport before first paint when opening
  useIsomorphicLayoutEffect(() => {
    if (!isRendered || !isOpen) {
      return;
    }

    const pillars = pillarRefs.current.filter(Boolean);
    if (prefersReducedMotion) {
      if (pillars.length > 0) {
        gsap.set(pillars, { yPercent: 0 });
      }
      if (ambientRef.current) {
        gsap.set(ambientRef.current, { opacity: 1 });
      }
      if (contentRef.current) {
        gsap.set(contentRef.current, { opacity: 1, y: 0 });
      }
      return;
    }

    if (pillars.length > 0) {
      gsap.set(pillars, { yPercent: -100 });
    }
    if (ambientRef.current) {
      gsap.set(ambientRef.current, { opacity: 0 });
    }
    if (contentRef.current) {
      gsap.set(contentRef.current, { opacity: 0, y: 14 });
    }
  }, [isOpen, isRendered, prefersReducedMotion]);

  // Drive Pillar-by-Pillar GSAP shutter opening & closing transitions
  useEffect(() => {
    if (!isRendered) {
      return;
    }

    const pillars = pillarRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const contentEl = contentRef.current;
    const ambientEl = ambientRef.current;

    if (activeTimelineRef.current) {
      activeTimelineRef.current.kill();
      activeTimelineRef.current = null;
    }

    if (prefersReducedMotion) {
      if (!isOpen) {
        const rafId = window.requestAnimationFrame(() => setIsRendered(false));
        return () => window.cancelAnimationFrame(rafId);
      }
      return;
    }

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline();
      activeTimelineRef.current = timeline;

      if (isOpen) {
        const navItems = contentEl
          ? Array.from(contentEl.querySelectorAll("[data-shutter-item]"))
          : [];

        if (pillars.length > 0) {
          timeline.to(pillars, {
            yPercent: 0,
            duration: 0.56,
            stagger: 0.06,
            ease: "power4.inOut",
          });
        }
        if (ambientEl) {
          timeline.to(
            ambientEl,
            { opacity: 1, duration: 0.4, ease: "power2.out" },
            "-=0.25"
          );
        }
        if (contentEl) {
          timeline.to(
            contentEl,
            { opacity: 1, y: 0, duration: 0.36, ease: "power3.out" },
            "-=0.28"
          );
        }
        if (navItems.length > 0) {
          timeline.fromTo(
            navItems,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              stagger: 0.04,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.24"
          );
        }
      } else {
        if (contentEl) {
          timeline.to(contentEl, {
            opacity: 0,
            y: -10,
            duration: 0.16,
            ease: "power2.in",
          });
        }
        if (ambientEl) {
          timeline.to(ambientEl, { opacity: 0, duration: 0.16 }, "<");
        }
        if (pillars.length > 0) {
          timeline.to(
            pillars,
            {
              yPercent: -100,
              duration: 0.46,
              stagger: { each: 0.045, from: "end" },
              ease: "power3.in",
            },
            "-=0.06"
          );
        }
        timeline.eventCallback("onComplete", () => {
          setHoveredHref(null);
          setIsRendered(false);
        });
      }
    }, panelRef);

    return () => {
      if (activeTimelineRef.current) {
        activeTimelineRef.current.kill();
        activeTimelineRef.current = null;
      }
      ctx.revert();
    };
  }, [isOpen, isRendered, prefersReducedMotion]);

  // Body scroll lock, initial focus transfer, Escape dismissal, and focus trap
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusRaf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      const panelEl = panelRef.current;
      if (event.key === "Tab" && panelEl) {
        const focusables = Array.from(
          panelEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) {
          return;
        }

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusRaf);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function" &&
        document.contains(previousFocusRef.current)
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isRendered) {
    return null;
  }

  const companyName = company?.name ?? tCommon("brandName");
  const rawCity = company?.location.city || zepContact.city;
  const city = isPlaceholderValue(rawCity) ? tCommon("region") : rawCity;
  const country = company?.location.country ?? zepContact.country;
  const rawEmail = company?.contact.email || zepContact.email;
  const emailDisplay = isPlaceholderValue(rawEmail) ? "" : rawEmail;
  const mailtoHref = emailDisplay ? buildSafeMailtoHref(emailDisplay) : null;
  const phoneEntries =
    company?.contact.phones && company.contact.phones.length > 0
      ? company.contact.phones
      : company?.contact.phoneDisplay
        ? [
            {
              label: "Primary",
              display: company.contact.phoneDisplay,
              tel: company.contact.phoneRaw,
              whatsapp: "",
            },
          ]
        : zepContact.phones;

  const activeRouteItem =
    PRIMARY_NAV_ITEMS.find((item) => isRouteActive(pathname, item.href)) ??
    PRIMARY_NAV_ITEMS[0];
  const showcaseHref = hoveredHref ?? activeRouteItem?.href ?? SITE_ROUTES.home;
  const showcaseKey: NavKey = NAV_KEY_BY_HREF[showcaseHref] ?? "home";
  const showcaseIndex = Math.max(
    0,
    PRIMARY_NAV_ITEMS.findIndex((item) => item.href === showcaseHref)
  );

  return (
    <div
      ref={panelRef}
      id="zep-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={tAcc("mobileMenuDialog")}
      data-theme="dark"
      className="fixed inset-0 z-[var(--z-overlay)] overflow-hidden text-[#F4F1EA]"
    >
      {/* Layer 0: Five Vertical Architectural Shutter Pillars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-5"
      >
        {Array.from({ length: SHUTTER_PILLAR_COUNT }).map((_, colIndex) => (
          <div
            key={colIndex}
            ref={(el) => {
              pillarRefs.current[colIndex] = el;
            }}
            className={cn(
              "relative h-full w-full bg-[#191A18] will-change-transform",
              colIndex < SHUTTER_PILLAR_COUNT - 1 &&
                "border-r border-[rgba(244,241,234,0.06)]"
            )}
          >
            <div
              className={cn(
                "absolute inset-0",
                colIndex % 2 === 0
                  ? "bg-[linear-gradient(180deg,rgba(244,241,234,0.025)_0%,transparent_48%,rgba(153,124,89,0.04)_100%)]"
                  : "bg-[linear-gradient(180deg,rgba(153,124,89,0.035)_0%,transparent_55%,rgba(16,17,15,0.38)_100%)]"
              )}
            />
          </div>
        ))}
      </div>

      {/* Layer 1: Warm Brass Architectural Studio Atmosphere & Blueprint Grid */}
      <div
        ref={ambientRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_28%,rgba(153,124,89,0.16),transparent_60%),linear-gradient(180deg,rgba(24,25,23,0.12)_0%,rgba(18,19,17,0.42)_100%)]"
      />

      {/* Layer 2: Interactive Navigation & Field Showcase */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col overflow-y-auto"
      >
        <Container className="flex min-h-full flex-col justify-between py-5 lg:py-7">
          {/* Top Chrome Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[rgba(244,241,234,0.14)] pb-4 lg:pb-5">
            <Link
              href={SITE_ROUTES.home}
              onClick={onClose}
              className="group inline-flex items-center gap-3"
              aria-label={tAcc("mobileHomeLink", { companyName })}
              data-cursor="link"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="text-[#F4F1EA] transition-colors duration-[var(--duration-fast)] group-hover:text-[#D5A15F]"
              >
                <rect
                  x="1"
                  y="1"
                  width="30"
                  height="30"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <path
                  d="M8.5 10H23.5L8.5 22H23.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F4F1EA]">
                  {companyName}
                </span>
                <span className="mt-1 hidden text-[0.625rem] uppercase tracking-[0.18em] text-[#B9B1A3] sm:block">
                  {tCommon("preloaderTagline")}
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <LanguageSwitcher />

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={tAcc("closeMenu")}
                data-cursor="button"
                className="group inline-flex h-10 items-center gap-2.5 border border-[rgba(244,241,234,0.26)] px-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F4F1EA] transition-colors duration-[var(--duration-fast)] hover:border-[#D5A15F] hover:text-[#D5A15F]"
              >
                <span className="hidden sm:inline">{tNav("closeHint")}</span>
                <X
                  className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:rotate-90"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>

          {/* Center Editorial Grid */}
          <div className="my-auto grid grid-cols-1 gap-8 py-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-5">
            {/* Primary Route List */}
            <nav
              aria-label={tAcc("mobileNav")}
              className="lg:col-span-7"
              onMouseLeave={() => setHoveredHref(null)}
            >
              <p className="text-eyebrow mb-3 text-[#D5A15F]">
                {tNav("indexLabel")} — {String(PRIMARY_NAV_ITEMS.length).padStart(2, "0")}
              </p>

              <ul className="flex flex-col divide-y divide-[rgba(244,241,234,0.09)] border-y border-[rgba(244,241,234,0.09)]">
                {PRIMARY_NAV_ITEMS.map((item, index) => {
                  const navKey = NAV_KEY_BY_HREF[item.href] ?? "home";
                  const NavIcon = NAV_ICON_BY_KEY[navKey];
                  const active = isRouteActive(pathname, item.href);
                  const isFocusedOrHovered = hoveredHref === item.href;
                  const isDimmed = hoveredHref !== null && !isFocusedOrHovered;
                  const label = tNav(navKey);
                  const subtitle = tNav(`menuSubtitles.${navKey}`);
                  const numLabel = String(index + 1).padStart(2, "0");

                  return (
                    <li key={item.href} data-shutter-item>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        onMouseEnter={() => setHoveredHref(item.href)}
                        onFocus={() => setHoveredHref(item.href)}
                        aria-current={active ? "page" : undefined}
                        data-cursor="link"
                        className={cn(
                          "group relative flex items-center justify-between gap-4 py-2.5 transition-opacity duration-[var(--duration-fast)] lg:py-3",
                          isDimmed ? "opacity-50" : "opacity-100"
                        )}
                      >
                        <span className="flex items-center gap-3.5 sm:gap-5">
                          <span
                            className={cn(
                              "font-body text-xs font-medium tracking-[0.16em] tabular-nums transition-colors duration-[var(--duration-fast)]",
                              active || isFocusedOrHovered
                                ? "text-[var(--color-marigold)]"
                                : "text-[#9B9D96] group-hover:text-[var(--color-marigold)]"
                            )}
                          >
                            {numLabel}
                          </span>
                          <NavIcon
                            aria-hidden="true"
                            className={cn(
                              "h-4.5 w-4.5 shrink-0 transition-colors duration-[var(--duration-fast)]",
                              active
                                ? "text-[var(--color-marigold)]"
                                : "text-[#B9B1A3] group-hover:text-[var(--color-marigold)]"
                            )}
                            strokeWidth={1.65}
                          />
                          <span className="relative">
                            <span
                              className={cn(
                                "font-display inline-block text-3xl tracking-[-0.02em] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] sm:text-4xl lg:text-[clamp(2rem,3.3vw,3.15rem)] lg:leading-[1.06] group-hover:translate-x-1.5",
                                active
                                  ? "text-[var(--color-marigold)]"
                                  : "text-[#F4F1EA] group-hover:text-[#F4F1EA]"
                              )}
                            >
                              {label}
                            </span>
                            {active ? (
                              <span
                                aria-hidden="true"
                                style={{ background: "var(--gradient-warm)" }}
                                className="mt-1 block h-[2px] w-full"
                              />
                            ) : null}
                          </span>
                        </span>

                        <span className="flex shrink-0 items-center gap-3">
                          <span className="hidden text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[#B9B1A3] transition-colors duration-[var(--duration-fast)] group-hover:text-[#F4F1EA] sm:inline">
                            {subtitle}
                          </span>
                          <ArrowUpRight
                            className={cn(
                              "h-4 w-4 transition-all duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                              active || isFocusedOrHovered
                                ? "text-[#D5A15F]"
                                : "text-[#9B9D96] group-hover:text-[#F4F1EA]"
                            )}
                            strokeWidth={1.5}
                          />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Hover Showcase Visual & Direct Dossier (Desktop) */}
            <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:gap-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-sm)] border border-[rgba(244,241,234,0.16)] bg-[#141513] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const itemKey = NAV_KEY_BY_HREF[item.href] ?? "home";
                  const media = PREVIEW_MEDIA_BY_KEY[itemKey];
                  const isShown = showcaseHref === item.href;

                  return (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={item.href}
                      src={media.src}
                      alt={media.alt}
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[var(--ease-out)]",
                        isShown
                          ? "opacity-100 scale-100"
                          : "pointer-events-none opacity-0 scale-105"
                      )}
                    />
                  );
                })}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141513]/92 via-[#141513]/25 to-transparent"
                />

                <div className="pointer-events-none absolute right-0 bottom-0 left-0 p-5">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#D5A15F] tabular-nums">
                    {String(showcaseIndex + 1).padStart(2, "0")} /{" "}
                    {String(PRIMARY_NAV_ITEMS.length).padStart(2, "0")} ·{" "}
                    {tNav(`menuSubtitles.${showcaseKey}`)}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F4F1EA]">
                    {tNav(`menuCaptions.${showcaseKey}`)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 border border-[rgba(244,241,234,0.12)] bg-[rgba(244,241,234,0.03)] p-5 rounded-[var(--radius-sm)]">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#9B9D96]">
                      {tFooter("studioLabel")}
                    </p>
                    <p className="mt-1 text-[#F4F1EA]">
                      {[city, country].filter(Boolean).join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#9B9D96]">
                      {tFooter("directLabel")}
                    </p>
                    <div className="mt-1 flex flex-col gap-0.5 text-[#F4F1EA]">
                      {phoneEntries[0] ? (
                        (() => {
                          const telHref = buildSafeTelHref(phoneEntries[0].tel);
                          return telHref ? (
                            <a href={telHref} className="hover:text-[#D5A15F]">
                              {phoneEntries[0].display}
                            </a>
                          ) : (
                            <span>{phoneEntries[0].display}</span>
                          );
                        })()
                      ) : null}
                      {mailtoHref ? (
                        <a
                          href={mailtoHref}
                          className="truncate hover:text-[#D5A15F]"
                        >
                          {emailDisplay}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>

                <Button
                  href={SITE_ROUTES.contact}
                  onClick={onClose}
                  variant="secondary"
                  size="md"
                  icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
                  className="w-full justify-between !border-[#F4F1EA] !bg-[#F4F1EA] !text-[#20211F] hover:!border-[#D5A15F] hover:!bg-[#D5A15F]"
                >
                  {tNav("discussCommission")}
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile Contact Strip + Shared Legal Footer */}
          <div className="flex flex-col gap-5 border-t border-[rgba(244,241,234,0.14)] pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 lg:hidden">
              <Button
                href={SITE_ROUTES.contact}
                onClick={onClose}
                variant="secondary"
                size="lg"
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
                className="w-full justify-between !border-[#F4F1EA] !bg-[#F4F1EA] !text-[#20211F] hover:!border-[#D5A15F] hover:!bg-[#D5A15F]"
              >
                {tNav("discussCommission")}
              </Button>

              <div className="grid grid-cols-1 gap-2 text-xs text-[#B9B1A3] sm:grid-cols-2">
                {city || country ? (
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#9B9D96]">
                      {tFooter("studioLabel")}
                    </p>
                    <p className="mt-1 text-[#F4F1EA]">
                      {[city, country].filter(Boolean).join(", ")}
                    </p>
                  </div>
                ) : null}
                {phoneEntries.length > 0 || emailDisplay ? (
                  <div>
                    <p className="uppercase tracking-[0.14em] text-[#9B9D96]">
                      {tFooter("directLabel")}
                    </p>
                    <div className="mt-1 flex flex-col gap-0.5 text-[#F4F1EA]">
                      {phoneEntries.map((entry) => {
                        const entryTelHref = buildSafeTelHref(entry.tel);
                        return entryTelHref ? (
                          <a
                            key={entry.display}
                            href={entryTelHref}
                            className="hover:text-[#D5A15F]"
                          >
                            {entry.display}
                          </a>
                        ) : (
                          <span key={entry.display}>{entry.display}</span>
                        );
                      })}
                      {mailtoHref ? (
                        <a href={mailtoHref} className="hover:text-[#D5A15F]">
                          {emailDisplay}
                        </a>
                      ) : emailDisplay ? (
                        <span>{emailDisplay}</span>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.6875rem] uppercase tracking-[0.14em] text-[#B9B1A3]">
              {FOOTER_LEGAL_ITEMS.map((legalItem) => {
                const legalKey = LEGAL_KEY_BY_HREF[legalItem.href];
                const legalLabel = legalKey ? tNav(legalKey) : legalItem.label;
                return (
                  <Link
                    key={legalItem.href}
                    href={legalItem.href}
                    onClick={onClose}
                    data-cursor="link"
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    {legalLabel}
                  </Link>
                );
              })}
            </div>

            <p className="hidden text-[0.6875rem] uppercase tracking-[0.14em] text-[#9B9D96] lg:block">
              {tCommon("industry")}
            </p>
          </div>
        </Container>
      </div>
    </div>
  );
}
