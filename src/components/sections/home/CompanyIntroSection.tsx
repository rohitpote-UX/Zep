import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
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
  const tMedia = useTranslations("media");
  const resolvedEyebrow = eyebrow ?? tIntro("eyebrow");
  const resolvedHeading1 = headingLine1 ?? tIntro("headingLine1");
  const resolvedHeading2 = headingLine2 ?? tIntro("headingLine2");
  const resolvedCta = ctaLabel ?? tIntro("cta");

  const leadFrame = ZEP_MEDIA_BY_ID["img-008"];
  const ceilingFrame = ZEP_MEDIA_BY_ID["img-111"];
  // Bright finished interior with a green view (avoids repeating the hero house)
  const duskDetailFrame = ZEP_MEDIA_BY_ID["img-084"];

  return (
    <section id="who-we-are" className="section-space bg-gradient-to-br from-[var(--color-marigold-tint)] via-[var(--color-paper)] to-[var(--color-terracotta-tint)]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <RevealText y={14}>
              <p className="text-eyebrow mb-4 text-[var(--color-terracotta-ink)]">
                {resolvedEyebrow}
              </p>
            </RevealText>

            <RevealText delay={0.05} y={24}>
              <div className="border-l-4 border-[var(--color-terracotta)] pl-5">
                <h2 className="text-h1 text-[var(--color-ink)]">
                  <span className="block">{resolvedHeading1}</span>
                  <span className="block">{resolvedHeading2}</span>
                </h2>
              </div>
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
              {/* Subtle offset terracotta architectural accent border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-[88%] w-[88%] border border-[var(--color-terracotta)]/45 sm:-right-3.5 sm:-bottom-3.5"
              />

              {/* Marigold verified field-craft badge */}
              <div className="relative z-10 mb-3 inline-flex items-center gap-2 border border-[#C4891E] bg-[var(--color-marigold)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#20211F] shadow-sm">
                <span>{tIntro("collageBadge")}</span>
              </div>

              <div className="relative grid grid-cols-12 items-start gap-3 sm:gap-4">
                {/* Primary Left Frame: ZEP Field Engineer Alignment */}
                <div className="group relative col-span-7 border border-[var(--color-line)] bg-[var(--color-paper)] p-2 shadow-[0_20px_48px_-24px_rgba(32,33,31,0.22)] sm:p-2.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 left-1 h-2 w-2 border-t border-l border-[var(--color-terracotta)]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 bottom-1 h-2 w-2 border-r border-b border-[var(--color-terracotta)]"
                  />
                  <ImageReveal
                    src={leadFrame.src}
                    alt={imageAlt || tMedia("altByAssetId.img-008")}
                    blurDataURL={leadFrame.blurDataURL}
                    fallbackSrc={leadFrame.fallbackSrc}
                    aspectRatio="3 / 4"
                    objectPosition="50% 22%"
                    revealDirection="up"
                    sizes="(max-width: 1023px) 58vw, 28vw"
                  />
                </div>

                {/* Secondary Right Stack: Terracotta Coffered Ceiling & Dusk Facade */}
                <div className="col-span-5 flex flex-col gap-3 sm:gap-4 sm:pt-8">
                  <div className="group relative border border-[var(--color-line)] bg-[var(--color-paper)] p-2 shadow-[0_18px_40px_-22px_rgba(32,33,31,0.2)] sm:p-2.5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 left-1 h-2 w-2 border-t border-l border-[var(--color-basalt-green)]"
                    />
                    <ImageReveal
                      src={ceilingFrame.src}
                      alt={tMedia("altByAssetId.img-111")}
                      blurDataURL={ceilingFrame.blurDataURL}
                      fallbackSrc={ceilingFrame.fallbackSrc}
                      aspectRatio="4 / 5"
                      objectPosition="50% 45%"
                      revealDirection="left"
                      sizes="(max-width: 1023px) 40vw, 20vw"
                    />
                  </div>

                  <div className="group relative border border-[var(--color-line)] bg-[var(--color-paper)] p-2 shadow-[0_18px_40px_-22px_rgba(32,33,31,0.2)] sm:p-2.5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-1 bottom-1 h-2 w-2 border-r border-b border-[var(--color-dusk)]"
                    />
                    <ImageReveal
                      src={duskDetailFrame.src}
                      alt={tMedia("altByAssetId.img-084")}
                      blurDataURL={duskDetailFrame.blurDataURL}
                      fallbackSrc={duskDetailFrame.fallbackSrc}
                      aspectRatio="4 / 5"
                      objectPosition="50% 50%"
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
