import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE_ROUTES } from "@/lib/constants";
import { Button, Container, ImageReveal, RevealText } from "@/components/ui";

export interface CompanyIntroSectionProps {
  readonly eyebrow?: string;
  readonly headingLine1?: string;
  readonly headingLine2?: string;
  readonly introLead: string;
  readonly body: string;
  readonly ctaLabel?: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imageBlurDataURL?: string;
  readonly imageFallbackSrc?: string;
  readonly imageObjectPosition?: string;
  readonly caption?: string;
}

export function CompanyIntroSection({
  eyebrow,
  headingLine1,
  headingLine2,
  introLead,
  body,
  ctaLabel,
  imageAlt,
  caption,
}: CompanyIntroSectionProps) {
  const tIntro = useTranslations("home.intro");
  const resolvedEyebrow = eyebrow ?? tIntro("eyebrow");
  const resolvedHeading1 = headingLine1 ?? tIntro("headingLine1");
  const resolvedHeading2 = headingLine2 ?? tIntro("headingLine2");
  const resolvedCta = ctaLabel ?? tIntro("cta");

  return (
    <section id="who-we-are" className="section-space">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <RevealText y={14}>
              <p className="text-eyebrow mb-4 text-[var(--color-accent-ink)]">
                {resolvedEyebrow}
              </p>
            </RevealText>

            <RevealText delay={0.05} y={24}>
              <h2 className="text-h1 text-[var(--color-ink)]">
                <span className="block">{resolvedHeading1}</span>
                <span className="block">{resolvedHeading2}</span>
              </h2>
            </RevealText>

            <RevealText delay={0.12} y={18} className="mt-7 space-y-4">
              <p className="text-lg leading-relaxed text-[var(--color-ink)]">
                {introLead}
              </p>
              {body ? (
                <p className="text-[var(--color-muted-ink)]">{body}</p>
              ) : null}
            </RevealText>

            <div className="mt-9">
              <Button
                href={SITE_ROUTES.about}
                variant="outline"
                size="md"
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
              >
                {resolvedCta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              {/* Subtle offset architectural accent border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-[88%] w-[88%] border border-[var(--color-accent-ink)]/30 sm:-right-3.5 sm:-bottom-3.5"
              />

              <div className="relative grid grid-cols-12 items-start gap-3 sm:gap-4">
                {/* Primary Left Frame: Blueprint & Center Line Plan */}
                <div className="group relative col-span-7 border border-[var(--color-line)] bg-[var(--color-paper)] p-2 shadow-[0_20px_48px_-24px_rgba(32,33,31,0.22)] sm:p-2.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 left-1 h-2 w-2 border-t border-l border-[var(--color-accent-ink)]/55"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 bottom-1 h-2 w-2 border-r border-b border-[var(--color-accent-ink)]/55"
                  />
                  <ImageReveal
                    src="/images/intro/build-p1.jpg"
                    alt={imageAlt}
                    aspectRatio="3 / 4"
                    objectPosition="50% 22%"
                    revealDirection="up"
                    sizes="(max-width: 1023px) 58vw, 28vw"
                  />
                </div>

                {/* Secondary Right Stack: Grid Layout & Branded Site Supervision */}
                <div className="col-span-5 flex flex-col gap-3 sm:gap-4 sm:pt-8">
                  <div className="group relative border border-[var(--color-line)] bg-[var(--color-paper)] p-2 shadow-[0_18px_40px_-22px_rgba(32,33,31,0.2)] sm:p-2.5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 left-1 h-2 w-2 border-t border-l border-[var(--color-accent-ink)]/55"
                    />
                    <ImageReveal
                      src="/images/intro/build-p2.jpg"
                      alt="ZEP Construction engineers and site team marking foundation grid lines"
                      aspectRatio="4 / 5"
                      objectPosition="50% 25%"
                      revealDirection="left"
                      sizes="(max-width: 1023px) 40vw, 20vw"
                    />
                  </div>

                  <div className="group relative border border-[var(--color-line)] bg-[var(--color-paper)] p-2 shadow-[0_18px_40px_-22px_rgba(32,33,31,0.2)] sm:p-2.5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-1 bottom-1 h-2 w-2 border-r border-b border-[var(--color-accent-ink)]/55"
                    />
                    <ImageReveal
                      src="/images/intro/build-p3.jpg"
                      alt="ZEP Construction site supervisor in branded safety vest overseeing field layout"
                      aspectRatio="4 / 5"
                      objectPosition="50% 20%"
                      revealDirection="right"
                      sizes="(max-width: 1023px) 40vw, 20vw"
                    />
                  </div>
                </div>
              </div>

              {caption ? (
                <p className="mt-3 text-xs tracking-[0.06em] text-[var(--color-muted-ink)]">
                  {caption}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
