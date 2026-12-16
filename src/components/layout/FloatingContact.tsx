"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { MessageCircle, Phone } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { zepContact } from "@/data/zep";
import type { CompanyConfig } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { buildSafeTelHref, buildSafeWhatsAppHref } from "@/lib/utils";

export interface FloatingContactProps {
  readonly company?: CompanyConfig | null;
}

/**
 * Floating WhatsApp / Call actions driven from centralized / live CompanyConfig.
 * Always visible on phones; on tablet/desktop they fade in once the hero
 * (which has its own call buttons) has scrolled away. Respects safe-area insets.
 */
export function FloatingContact({ company }: FloatingContactProps) {
  const pathname = usePathname();
  const tAcc = useTranslations("accessibility");
  const tCommon = useTranslations("common");
  const tContact = useTranslations("contact");
  const tNav = useTranslations("navigation");
  const [pastHero, setPastHero] = useState<boolean>(false);

  useEffect(() => {
    const update = () => setPastHero(window.scrollY > window.innerHeight * 0.75);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (pathname === SITE_ROUTES.contact) {
    return null;
  }

  const brandName = company?.name ?? tCommon("brandName");
  const primaryPhone = company?.contact.phones?.[0] ?? zepContact.phones[0];
  const resolvedPhoneDisplay = company?.contact.phoneDisplay || primaryPhone.display;
  const resolvedWhatsappDisplay =
    company?.contact.whatsappDisplay || primaryPhone.display;
  const telHref = buildSafeTelHref(company?.contact.phoneRaw || primaryPhone.tel);
  const whatsappHref = buildSafeWhatsAppHref(
    company?.contact.whatsappNumber || primaryPhone.whatsappDigits,
    tContact("whatsappPrefill", { brandName })
  );

  return (
    <aside
      aria-label={tAcc("quickMobileContact")}
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-[var(--z-floating)] flex items-center gap-2.5 md:right-6 md:bottom-6 md:flex-col md:items-end md:transition-[opacity,transform,visibility] md:duration-500 ${
        pastHero
          ? "md:visible md:translate-y-0 md:opacity-100"
          : "md:invisible md:translate-y-4 md:opacity-0"
      }`}
    >
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tAcc("messageWhatsapp", {
            brandName,
            phone: resolvedWhatsappDisplay,
          })}
          className="inline-flex min-h-12 min-w-12 items-center gap-2 rounded-full border border-[#1EA851] bg-[var(--color-whatsapp)] px-4 text-xs font-bold uppercase tracking-[0.1em] text-[#20211F] shadow-xl transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          <MessageCircle className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />
          <span>{tCommon("whatsapp")}</span>
        </a>
      ) : (
        <Link
          href={SITE_ROUTES.contact}
          aria-label={tAcc("openContactPage")}
          className="inline-flex min-h-12 min-w-12 items-center gap-2 rounded-full border border-[#1EA851] bg-[var(--color-whatsapp)] px-4 text-xs font-bold uppercase tracking-[0.1em] text-[#20211F] shadow-xl transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          <MessageCircle className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />
          <span>{tCommon("whatsapp")}</span>
        </Link>
      )}

      {telHref ? (
        <a
          href={telHref}
          aria-label={tAcc("callPhone", {
            brandName,
            phone: resolvedPhoneDisplay,
          })}
          className="inline-flex min-h-12 min-w-12 items-center gap-2 rounded-full border border-[#7D351A] bg-[var(--color-terracotta-ink)] px-4 text-xs font-bold uppercase tracking-[0.1em] text-[#F4F1EA] shadow-xl transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          <Phone className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />
          <span>{tCommon("call")}</span>
        </a>
      ) : (
        <Link
          href={SITE_ROUTES.contact}
          aria-label={tAcc("contactBrand", { brandName })}
          className="inline-flex min-h-12 min-w-12 items-center gap-2 rounded-full border border-[#7D351A] bg-[var(--color-terracotta-ink)] px-4 text-xs font-bold uppercase tracking-[0.1em] text-[#F4F1EA] shadow-xl transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          <Phone className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />
          <span>{tNav("contact")}</span>
        </Link>
      )}
    </aside>
  );
}
