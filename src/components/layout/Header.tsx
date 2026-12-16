"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import type { CompanyConfig } from "@/lib/api/types";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { HEADER_SCROLL_THRESHOLD, SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export interface HeaderProps {
  readonly company?: CompanyConfig | null;
}

const DARK_TOP_ROUTES = new Set<string>([
  SITE_ROUTES.home,
  SITE_ROUTES.about,
  SITE_ROUTES.projects,
  SITE_ROUTES.services,
  SITE_ROUTES.gallery,
  SITE_ROUTES.videos,
  SITE_ROUTES.blog,
  SITE_ROUTES.contact,
  SITE_ROUTES.careers,
]);

export function Header({ company }: HeaderProps) {
  const pathname = usePathname();
  const tNav = useTranslations("navigation");
  const tCommon = useTranslations("common");
  const tAcc = useTranslations("accessibility");
  const { direction, isScrolled } = useScrollDirection(HEADER_SCROLL_THRESHOLD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  }

  const handleCloseMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const shouldHideHeader =
    isScrolled &&
    direction === "down" &&
    !hasKeyboardFocus &&
    !isMobileMenuOpen;

  const isDarkHeroTop = !isScrolled && DARK_TOP_ROUTES.has(pathname);
  const brandName = company?.name ?? tCommon("brandName");

  return (
    <>
      <header
        data-theme={isDarkHeroTop ? "dark" : undefined}
        onFocusCapture={() => setHasKeyboardFocus(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setHasKeyboardFocus(false);
          }
        }}
        className={cn(
          "fixed top-0 right-0 left-0 z-[var(--z-header)] transition-all duration-[var(--duration-normal)] ease-[var(--ease-out)]",
          isScrolled
            ? "border-b border-[var(--color-line)] bg-[var(--color-paper-translucent)] backdrop-blur-md"
            : isDarkHeroTop
              ? "border-b border-transparent bg-gradient-to-b from-[#20211F]/65 to-transparent"
              : "border-b border-transparent bg-transparent",
          shouldHideHeader ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <Container className="flex h-[var(--header-height)] items-center justify-between gap-4 lg:gap-6">
          <Link
            href={SITE_ROUTES.home}
            aria-label={tAcc("returnHome", { brandName })}
            className="group inline-flex shrink-0 items-center gap-3 py-1"
            data-cursor="link"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="text-[var(--color-ink)] transition-colors duration-[var(--duration-fast)] group-hover:text-[var(--color-accent)]"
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
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-ink)]">
                {tCommon("brandShort")}
              </span>
              <span className="hidden text-[0.625rem] uppercase tracking-[0.18em] text-[var(--color-muted-ink)] sm:block">
                {tCommon("brandSuffix")}
              </span>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-3">
            <LanguageSwitcher />

            <div className="hidden lg:block">
              <Button
                href={SITE_ROUTES.contact}
                variant="accent"
                size="sm"
                icon={<ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />}
              >
                {tNav("inquireCta")}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="zep-mobile-menu"
              aria-label={tAcc("openMenu")}
              data-cursor="button"
              className="group inline-flex h-11 w-11 items-center justify-center border border-[var(--color-ink)]/40 bg-transparent text-[var(--color-ink)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:border-[var(--color-terracotta-ink)] hover:bg-[var(--color-terracotta-ink)] hover:text-[#F4F1EA] lg:h-10 lg:w-10"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="2"
                  y1="4.5"
                  x2="16"
                  y2="4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <line
                  x1="5"
                  y1="9"
                  x2="16"
                  y2="9"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:-translate-x-0.5"
                />
                <line
                  x1="2"
                  y1="13.5"
                  x2="13"
                  y2="13.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5"
                />
              </svg>
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={handleCloseMenu}
        company={company}
      />
    </>
  );
}
