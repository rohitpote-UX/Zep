import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { RevealText } from "@/components/ui/RevealText";
import { SITE_ROUTES } from "@/lib/constants";

export interface PageBannerProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly breadcrumbLabel: string;
  readonly statusTag?: string;
}

/**
 * Consistent editorial header block for inner routes built during the
 * foundation phase. Static copy stays server-rendered.
 */
export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  statusTag,
}: PageBannerProps) {
  const tNav = useTranslations("navigation");
  const tAcc = useTranslations("accessibility");

  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44">
      <Container>
        <nav
          aria-label={tAcc("breadcrumb")}
          className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[var(--color-muted-ink)]"
        >
          <Link
            href={SITE_ROUTES.home}
            className="transition-colors hover:text-[var(--color-ink)]"
          >
            {tNav("home")}
          </Link>
          <ArrowRight aria-hidden="true" className="h-3 w-3" strokeWidth={1.5} />
          <span className="text-[var(--color-ink)]">{breadcrumbLabel}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <p className="text-eyebrow text-[var(--color-accent-ink)]">
                {eyebrow}
              </p>
              {statusTag ? <Badge variant="stone">{statusTag}</Badge> : null}
            </div>
            <RevealText y={24}>
              <h1 className="text-h1 text-[var(--color-ink)]">{title}</h1>
            </RevealText>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <RevealText delay={0.08} y={16}>
              <p className="text-[var(--color-muted-ink)]">{description}</p>
            </RevealText>
          </div>
        </div>

        <Divider className="mt-14 sm:mt-16" />
      </Container>
    </section>
  );
}
