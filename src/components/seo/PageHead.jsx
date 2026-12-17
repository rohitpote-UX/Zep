import { useEffect } from "react";
import { useParams } from "react-router";
import { useLocale, useTranslations } from "use-intl";
import { applyHead } from "@/lib/seo/metadata";

/** Updates title and meta tags whenever the visitor moves to another page. */
export function PageHead({ getMetadata }) {
  const t = useTranslations();
  const locale = useLocale();
  const { slug } = useParams();

  useEffect(() => {
    applyHead(getMetadata({ t, locale, slug }));
  }, [getMetadata, t, locale, slug]);

  return null;
}
