import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "use-intl";
import { Button, Container } from "@/components/ui";
import { SITE_ROUTES } from "@/lib/constants";

/** Introduces the Karad service area and links to its dedicated page. */
export function KaradSection() {
  const t = useTranslations("karad.section");

  return (
    <section className="section-space bg-[var(--color-terracotta-tint)]">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-eyebrow mb-4 text-[var(--color-terracotta-ink)]">
              {t("eyebrow")}
            </p>
            <h2 className="text-h2 text-[var(--color-ink)]">{t("title")}</h2>
          </div>
          <div className="space-y-6 lg:col-span-5">
            <p className="text-[var(--color-muted-ink)]">{t("body")}</p>
            <Button
              href={SITE_ROUTES.karad}
              icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
            >
              {t("cta")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
