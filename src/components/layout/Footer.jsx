import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "use-intl";
import { Link } from "react-router";
import { zepContact } from "@/data/zep";
import {
  FOOTER_LEGAL_ITEMS,
  PRIMARY_NAV_ITEMS,
  SITE_ROUTES,
} from "@/lib/constants";
import {
  buildSafeMailtoHref,
  buildSafeTelHref,
  buildSafeWhatsAppHref,
  isPlaceholderValue,
} from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { BackToTop } from "./BackToTop";

const NAV_KEY_BY_HREF = {
  [SITE_ROUTES.home]: "home",
  [SITE_ROUTES.about]: "about",
  [SITE_ROUTES.projects]: "projects",
  [SITE_ROUTES.services]: "services",
  [SITE_ROUTES.gallery]: "gallery",
  [SITE_ROUTES.videos]: "videos",
  [SITE_ROUTES.blog]: "blog",
  [SITE_ROUTES.contact]: "contact",
};

const LEGAL_KEY_BY_HREF = {
  [SITE_ROUTES.careers]: "careers",
  [SITE_ROUTES.privacyPolicy]: "privacyPolicy",
  [SITE_ROUTES.terms]: "terms",
};

export function Footer({ company }) {
  const locale = useLocale();
  const tFooter = useTranslations("footer");
  const tNav = useTranslations("navigation");
  const tCommon = useTranslations("common");
  const tMission = useTranslations("mission");

  const currentYear = new Date().getFullYear();
  const brandName = company?.name ?? tCommon("brandName");
  const tagline =
    locale === "mr"
      ? tMission("statement")
      : company?.tagline || tMission("statement");

  const phoneEntries =
    company?.contact.phones && company.contact.phones.length > 0
      ? company.contact.phones
      : company?.contact.phoneDisplay
        ? [
            {
              label: "Primary",
              display: company.contact.phoneDisplay,
              tel: company.contact.phoneRaw,
              whatsapp:
                buildSafeWhatsAppHref(company.contact.whatsappNumber) ?? "",
              whatsappDigits: company.contact.whatsappNumber,
            },
          ]
        : zepContact.phones;

  const rawEmail = company?.contact.email || zepContact.email;
  const emailDisplay = isPlaceholderValue(rawEmail) ? "" : rawEmail;
  const mailtoHref = emailDisplay ? buildSafeMailtoHref(emailDisplay) : null;
  const socialLinks = (company?.socials ?? []).filter(
    (social) => !isPlaceholderValue(social.href),
  );

  return (
    <footer
      data-theme="dark"
      className="relative bg-[#20211F] pt-[var(--section-space)] pb-24 text-[#F4F1EA] md:pb-36"
    >
      <div
        aria-hidden="true"
        style={{ background: "var(--gradient-warm)" }}
        className="absolute inset-x-0 top-0 h-1"
      />
      <Container>
        {/* Closing Editorial CTA */}
        <div className="grid grid-cols-1 gap-8 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-eyebrow mb-4 text-[var(--color-marigold)]">
              {tFooter("ctaEyebrow")}
            </p>
            <h2 className="text-h1 text-[#F4F1EA]">{tFooter("ctaHeading")}</h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <p className="max-w-sm text-sm text-[#B9B1A3] lg:text-right">
              {tagline}
            </p>
            <Button
              href={SITE_ROUTES.contact}
              variant="accent"
              size="lg"
              icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
            >
              {tFooter("ctaButton")}
            </Button>
          </div>
        </div>

        <Divider />

        {/* Structured Directory */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Identity & Address */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Link
              to={SITE_ROUTES.home}
              className="inline-flex w-fit items-center gap-3"
              data-cursor="link"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="text-[#F4F1EA]"
              >
                <rect
                  x="1"
                  y="1"
                  width="30"
                  height="30"
                  stroke="#997C59"
                  strokeWidth="1.25"
                />
                <path
                  d="M8.5 10H23.5L8.5 22H23.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              </svg>
              <span className="text-sm font-semibold uppercase tracking-[0.22em]">
                {brandName}
              </span>
            </Link>

            {company ? (
              <address className="not-italic text-sm leading-relaxed text-[#B9B1A3]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F1EA]">
                  {tFooter("headOffice")}
                </p>
                {company.location.addressLine1 ? (
                  <p className="mt-2">{company.location.addressLine1}</p>
                ) : null}
                {company.location.addressLine2 ? (
                  <p>{company.location.addressLine2}</p>
                ) : null}
                <p
                  className={company.location.addressLine1 ? undefined : "mt-2"}
                >
                  {tCommon("city")}, {tCommon("country")}
                  {company.location.postalCode
                    ? ` ${company.location.postalCode}`
                    : ""}
                </p>
              </address>
            ) : null}
          </div>

          {/* Direct Contact */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <h3 className="text-eyebrow text-[#C7A982]">
              {tFooter("contactHeading")}
            </h3>
            {company ? (
              <dl className="flex flex-col gap-4 text-sm">
                {phoneEntries.length > 0 ? (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#9B9D96]">
                      {tCommon("telephone")}
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1">
                      {phoneEntries.map((entry) => {
                        const entryTelHref = buildSafeTelHref(entry.tel);
                        return entryTelHref ? (
                          <a
                            key={`tel-${entry.display}`}
                            href={entryTelHref}
                            className="text-[#F4F1EA] transition-colors hover:text-[var(--color-marigold)]"
                            data-cursor="link"
                          >
                            {entry.display}
                          </a>
                        ) : (
                          <span
                            key={`tel-${entry.display}`}
                            className="text-[#F4F1EA]"
                          >
                            {entry.display}
                          </span>
                        );
                      })}
                    </dd>
                  </div>
                ) : null}

                {emailDisplay ? (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#9B9D96]">
                      {tCommon("email")}
                    </dt>
                    <dd className="mt-1">
                      {mailtoHref ? (
                        <a
                          href={mailtoHref}
                          className="text-[#F4F1EA] transition-colors hover:text-[#997C59]"
                          data-cursor="link"
                        >
                          {emailDisplay}
                        </a>
                      ) : (
                        <span className="text-[#F4F1EA]">{emailDisplay}</span>
                      )}
                    </dd>
                  </div>
                ) : null}

                {phoneEntries.length > 0 ? (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#9B9D96]">
                      {tCommon("whatsapp")}
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1">
                      {phoneEntries.map((entry) => {
                        const entryWaHref =
                          entry.whatsapp ||
                          buildSafeWhatsAppHref(
                            entry.whatsappDigits ?? entry.tel,
                          );
                        return entryWaHref ? (
                          <a
                            key={`wa-${entry.display}`}
                            href={entryWaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#F4F1EA] transition-colors hover:text-[var(--color-marigold)]"
                            data-cursor="link"
                          >
                            {entry.display}
                          </a>
                        ) : (
                          <span
                            key={`wa-${entry.display}`}
                            className="text-[#F4F1EA]"
                          >
                            {entry.display}
                          </span>
                        );
                      })}
                    </dd>
                  </div>
                ) : null}
              </dl>
            ) : (
              <p className="text-sm text-[#B9B1A3]">
                {tFooter("contactUnavailable")}
              </p>
            )}
          </div>

          {/* Site Navigation */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <h3 className="text-eyebrow text-[#C7A982]">
              {tFooter("exploreHeading")}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const navKey = NAV_KEY_BY_HREF[item.href];
                const label = navKey ? tNav(navKey) : item.label;
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      data-cursor="link"
                      className="text-[#B9B1A3] transition-colors hover:text-[#F4F1EA]"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-2 lg:items-end">
            {socialLinks.length > 0 ? (
              <div className="flex flex-col gap-4 lg:items-end">
                <h3 className="text-eyebrow text-[#C7A982]">
                  {tFooter("channelsHeading")}
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm lg:items-end">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="link"
                        className="inline-flex items-center gap-1.5 text-[#B9B1A3] transition-colors hover:text-[var(--color-marigold)]"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          strokeWidth={1.5}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <BackToTop />
          </div>
        </div>

        <Divider />

        {/* Bottom Legal & Copyright */}
        <div className="flex flex-col gap-4 pt-8 text-xs text-[#9B9D96] sm:flex-row sm:items-center sm:justify-between">
          <p>{tFooter("copyright", { year: currentYear, brandName })}</p>

          <ul className="flex flex-wrap items-center gap-6">
            <li>
              <Link
                to={SITE_ROUTES.karad}
                data-cursor="link"
                className="transition-colors hover:text-[#F4F1EA]"
              >
                {tNav("karad")}
              </Link>
            </li>
            {FOOTER_LEGAL_ITEMS.map((item) => {
              const legalKey = LEGAL_KEY_BY_HREF[item.href];
              const label = legalKey ? tNav(legalKey) : item.label;
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    data-cursor="link"
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Website credit */}
        <div className="mt-8 flex flex-col gap-2 border border-[rgba(244,241,234,0.18)] px-5 py-4 text-sm text-[#B9B1A3] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {tFooter("creditLabel")}{" "}
            <a
              href="https://abnexa.in"
              target="_blank"
              rel="nofollow noopener"
              data-cursor="link"
              className="font-semibold text-[var(--color-marigold)] underline-offset-4 hover:underline"
            >
              Abnexa.in
            </a>
          </p>
          <p>
            {tFooter("creditPitch")}{" "}
            <a
              href="tel:+919689030301"
              data-cursor="link"
              className="font-semibold text-[#F4F1EA] underline-offset-4 hover:underline"
            >
              9689030301
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
