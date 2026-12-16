import Image from "next/image";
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
  readonly backgroundImageSrc?: string;
  readonly backgroundImageAlt?: string;
  readonly backgroundBlurDataURL?: string;
  readonly backgroundObjectPosition?: string;
}

/**
 * Consistent editorial header block for inner routes with real dusk-scrimmed
 * ZEP photography and WCAG AA marigold/ivory accents when an image is provided.
 */
export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  statusTag,
  backgroundImageSrc,
  backgroundImageAlt,
  backgroundBlurDataURL,
  backgroundObjectPosition = "50% 42%",
}: PageBannerProps) {
  const tNav = useTranslations("navigation");
  const tAcc = useTranslations("accessibility");

  if (backgroundImageSrc) {
    return (
      <section
        data-theme="dusk"
        className="relative overflow-hidden bg-[var(--color-dusk)] pt-32 pb-16 text-[#F4F1EA] sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={backgroundImageSrc}
            alt={backgroundImageAlt ?? title}
            fill
            priority
            sizes="100vw"
            placeholder={backgroundBlurDataURL ? "blur" : undefined}
            blurDataURL={backgroundBlurDataURL}
            style={{ objectPosition: backgroundObjectPosition }}
            className="object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            style={{ background: "var(--gradient-dusk)" }}
            className="absolute inset-0 opacity-82"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#20211F]/80 via-[#20211F]/35 to-[#20211F]/55"
          />
        </div>

        <Container className="relative z-10">
          <nav
            aria-label={tAcc("breadcrumb")}
            className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#D5DBF0]"
          >
            <Link
              href={SITE_ROUTES.home}
              className="transition-colors hover:text-[var(--color-marigold)]"
            >
              {tNav("home")}
            </Link>
            <ArrowRight aria-hidden="true" className="h-3 w-3 text-[var(--color-marigold)]" strokeWidth={1.5} />
            <span className="font-semibold text-[var(--color-marigold)]">
              {breadcrumbLabel}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <p className="text-eyebrow text-[var(--color-marigold)]">
                  {eyebrow}
                </p>
                {statusTag ? <Badge tone="marigold">{statusTag}</Badge> : null}
              </div>
              <RevealText y={24}>
                <h1 className="text-h1 text-[#F4F1EA]">{title}</h1>
              </RevealText>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <RevealText delay={0.08} y={16}>
                <p className="text-[#E6E9F4]/90">{description}</p>
              </RevealText>
            </div>
          </div>

          <div
            aria-hidden="true"
            style={{ background: "var(--gradient-warm)" }}
            className="mt-14 h-[2px] w-full opacity-75 sm:mt-16"
          />
        </Container>
      </section>
    );
  }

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
              <p className="text-eyebrow text-[var(--color-terracotta-ink)]">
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
