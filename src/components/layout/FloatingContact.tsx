"use client";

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
 * Mobile floating contact actions driven strictly from centralized / live CompanyConfig.
 * Respects safe-area insets and preserves the exact two-button layout.
 */
export function FloatingContact({ company }: FloatingContactProps) {
  const pathname = usePathname();
  const tAcc = useTranslations("accessibility");
  const tCommon = useTranslations("common");
  const tContact = useTranslations("contact");
  const tNav = useTranslations("navigation");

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
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-[var(--z-floating)] flex items-center gap-2.5 md:hidden"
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
          className="inline-flex h-12 w-12 items-center justify-center border border-[#997C59]/60 bg-[#20211F]/95 text-[#F4F1EA] shadow-lg backdrop-blur-sm transition-colors active:bg-[#997C59] active:text-[#20211F]"
        >
          <MessageCircle className="h-5 w-5" strokeWidth={1.6} />
        </a>
      ) : (
        <Link
          href={SITE_ROUTES.contact}
          aria-label={tAcc("openContactPage")}
          className="inline-flex h-12 w-12 items-center justify-center border border-[#997C59]/60 bg-[#20211F]/95 text-[#F4F1EA] shadow-lg backdrop-blur-sm transition-colors active:bg-[#997C59] active:text-[#20211F]"
        >
          <MessageCircle className="h-5 w-5" strokeWidth={1.6} />
        </Link>
      )}

      {telHref ? (
        <a
          href={telHref}
          aria-label={tAcc("callPhone", {
            brandName,
            phone: resolvedPhoneDisplay,
          })}
          className="inline-flex h-12 items-center gap-2 border border-[#997C59] bg-[#F4F1EA] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#20211F] shadow-lg transition-colors active:bg-[#C4A57B]"
        >
          <Phone className="h-4 w-4" strokeWidth={1.7} />
          <span>{tCommon("call")}</span>
        </a>
      ) : (
        <Link
          href={SITE_ROUTES.contact}
          aria-label={tAcc("contactBrand", { brandName })}
          className="inline-flex h-12 items-center gap-2 border border-[#997C59] bg-[#F4F1EA] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#20211F] shadow-lg transition-colors active:bg-[#C4A57B]"
        >
          <Phone className="h-4 w-4" strokeWidth={1.7} />
          <span>{tNav("contact")}</span>
        </Link>
      )}
    </aside>
  );
}
