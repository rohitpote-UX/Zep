import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Instrument_Serif, Manrope, Noto_Sans_Devanagari } from "next/font/google";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getLiveCompanySnapshot } from "@/lib/api/content-service";
import { getSiteBaseUrl } from "@/lib/api/endpoints";
import {
  buildConstructionBusinessSchema,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { BilingualPrompt } from "@/components/layout/BilingualPrompt";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRELOADER_MAX_DURATION_MS, PRELOADER_SESSION_KEY } from "@/lib/constants";
import "../globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  const [{ company, raw }, tMeta, tCommon] = await Promise.all([
    getLiveCompanySnapshot(),
    getTranslations({ locale: resolvedLocale, namespace: "metadata" }),
    getTranslations({ locale: resolvedLocale, namespace: "common" }),
  ]);

  const brandName = company?.name ?? tCommon("brandName");
  const description =
    resolvedLocale === "mr"
      ? tMeta("defaultDescription")
      : raw?.seo?.description || company?.tagline || tMeta("defaultDescription");
  const titleDefault =
    resolvedLocale === "mr"
      ? tMeta("defaultTitle")
      : raw?.seo?.title || tMeta("defaultTitle");

  return {
    metadataBase: new URL(getSiteBaseUrl()),
    title: {
      default: titleDefault,
      template: `%s | ${brandName}`,
    },
    description,
    icons: {
      icon: [{ url: raw?.favicon || "/icons/favicon.svg" }],
    },
    openGraph: {
      type: "website",
      siteName: brandName,
      title: titleDefault,
      description,
      images: [
        {
          url:
            raw?.seo?.image ||
            "/images/zep/services/residential/residential-contemporary-dusk-exterior-1280.webp",
          alt: brandName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titleDefault,
      description,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F1EA",
};

// Veil only for the first home-page visit of a session (matches Preloader.tsx).
const PRELOADER_BOOT_SCRIPT = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var p=window.location.pathname.replace(/\\/+$/,'');if(p!==''&&p!=='/mr')return;if(window.sessionStorage.getItem('${PRELOADER_SESSION_KEY}')==='1')return;document.documentElement.dataset.zepPreloader='active';window.setTimeout(function(){delete document.documentElement.dataset.zepPreloader;},${PRELOADER_MAX_DURATION_MS});}catch(e){}})();`;

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const [{ company }, messages, tAcc] = await Promise.all([
    getLiveCompanySnapshot(),
    getMessages(),
    getTranslations({ locale, namespace: "accessibility" }),
  ]);

  return (
    <html
      lang={locale}
      className={`${instrumentSerif.variable} ${manrope.variable} ${notoSansDevanagari.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT }}
        />
      </head>
      <body className="bg-[var(--color-paper)] text-[var(--color-ink)] antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <JsonLd data={buildWebSiteSchema(company)} />
          <JsonLd data={buildConstructionBusinessSchema(company)} />

          <a href="#main-content" className="skip-to-content">
            {tAcc("skipToContent")}
          </a>

          <SmoothScrollProvider>
            <Preloader />
            <CustomCursor />
            <ScrollProgress />
            <Header company={company} />
            <main id="main-content" tabIndex={-1} className="min-h-dvh outline-none">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer company={company} />
            <BilingualPrompt />
            <FloatingContact company={company} />
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
