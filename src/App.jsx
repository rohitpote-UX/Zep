import { Suspense } from "react";
import { Route, Routes, useLocation } from "react-router";
import { IntlProvider, useTranslations } from "use-intl";
import { BilingualPrompt } from "@/components/layout/BilingualPrompt";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageLoading } from "@/components/layout/PageLoading";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { TIME_ZONE } from "@/i18n/config";
import { getCompany } from "@/lib/content";
import {
  buildConstructionBusinessSchema,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";
import { ROUTES } from "@/routes";

function Layout() {
  const t = useTranslations("accessibility");
  const { pathname } = useLocation();
  const company = getCompany();

  return (
    <>
      <JsonLd data={buildWebSiteSchema(company)} />
      <JsonLd data={buildConstructionBusinessSchema(company)} />

      <a href="#main-content" className="skip-to-content">
        {t("skipToContent")}
      </a>

      <SmoothScrollProvider>
        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <Header company={company} />
        <main
          id="main-content"
          tabIndex={-1}
          className="min-h-dvh outline-none"
        >
          <Suspense fallback={<PageLoading />}>
            <PageTransition>
              <Routes>
                {ROUTES.map(({ path, Page }) => (
                  <Route
                    key={path}
                    path={path}
                    element={<Page key={pathname} />}
                  />
                ))}
              </Routes>
            </PageTransition>
            <ScrollManager />
          </Suspense>
        </main>
        <Footer company={company} />
        <BilingualPrompt />
        <FloatingContact company={company} />
      </SmoothScrollProvider>
    </>
  );
}

export function App({ locale, messages }) {
  return (
    <IntlProvider locale={locale} messages={messages} timeZone={TIME_ZONE}>
      <Layout />
    </IntlProvider>
  );
}
