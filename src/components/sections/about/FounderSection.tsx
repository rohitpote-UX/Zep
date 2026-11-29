import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE_ROUTES } from "@/lib/constants";
import { isPlaceholderValue } from "@/lib/utils";
import { Button, Container, ImageReveal, RevealText } from "@/components/ui";

export interface FounderSectionProps {
  readonly founderName?: string | null;
  readonly founderRole?: string | null;
  readonly founderQuote?: string | null;
}

/**
 * Editorial founder spotlight section with architectural framing,
 * ratio-locked portrait reveal, and founding perspective quote.
 */
export function FounderSection({
  founderName,
  founderRole,
  founderQuote,
}: FounderSectionProps) {
  const tAbout = useTranslations("about");

  const hasLiveName = Boolean(founderName && !isPlaceholderValue(founderName));
  const hasLiveRole = Boolean(founderRole && !isPlaceholderValue(founderRole));
  const hasLiveQuote = Boolean(founderQuote && !isPlaceholderValue(founderQuote));

  const resolvedQuote = hasLiveQuote
    ? founderQuote!
    : tAbout("leadership.founderQuote");
  const resolvedPrimaryIdentity = hasLiveName
    ? founderName!
    : tAbout("leadership.founderTitle");
  const resolvedSecondaryIdentity = hasLiveName && hasLiveRole
    ? founderRole!
    : tAbout("leadership.founderCompany");

  return (
    <section className="section-space relative overflow-hidden bg-[var(--color-surface)]/55">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Architectural Framed Portrait */}
          <div className="lg:col-span-5">
            <div className="group relative mx-auto max-w-md lg:max-w-none">
              {/* Offset architectural brass/stone backdrop frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full border border-[var(--color-accent-ink)]/35 transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:translate-y-1 sm:-right-4 sm:-bottom-4"
              />

              {/* Outer matted architectural frame */}
              <div className="relative border border-[var(--color-line)] bg-[var(--color-paper)] p-3 shadow-[0_24px_56px_-24px_rgba(32,33,31,0.22)] sm:p-4">
                {/* Corner architectural registration marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-[var(--color-accent-ink)]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-[var(--color-accent-ink)]/60"
                />

                <div className="relative overflow-hidden">
                  <ImageReveal
                    src="/images/about/founder.jpg"
                    alt={tAbout("leadership.founderPortraitAlt")}
                    aspectRatio="4 / 5"
                    objectPosition="50% 8%"
                    revealDirection="up"
                    sizes="(max-width: 1023px) 92vw, 38vw"
                  />

                  {/* Subtle architectural plaque anchored at bottom-left */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20211F]/80 via-[#20211F]/25 to-transparent p-5 pt-14">
                    <div className="inline-flex items-center gap-2.5 border border-[#F4F1EA]/25 bg-[#20211F]/85 px-3.5 py-2 backdrop-blur-sm">
                      <span
                        aria-hidden="true"
                        className="h-px w-5 bg-[#C7A982]"
                      />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]">
                        {tAbout("leadership.founderBadge")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Founding Perspective Editorial Column */}
          <div className="space-y-7 lg:col-span-7 lg:pl-8">
            <RevealText y={14}>
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-accent-ink)]"
                />
                <p className="text-eyebrow text-[var(--color-accent-ink)]">
                  {tAbout("leadership.directorEyebrow")}
                </p>
              </div>
            </RevealText>

            <RevealText delay={0.06} y={22}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none -mb-6 block text-6xl leading-none text-[var(--color-accent-ink)]/25 select-none sm:text-7xl"
                >
                  &ldquo;
                </span>
                <blockquote className="font-display text-2xl leading-[1.26] tracking-[-0.015em] text-[var(--color-ink)] sm:text-3xl lg:text-[2.25rem]">
                  {resolvedQuote}&rdquo;
                </blockquote>
              </div>
            </RevealText>

            <RevealText delay={0.12} y={16}>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--color-muted-ink)] sm:text-base">
                {tAbout("leadership.founderCaption")}
              </p>
            </RevealText>

            <div className="flex flex-col gap-6 border-t border-[var(--color-line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ink)]">
                  {resolvedPrimaryIdentity}
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-[0.15em] text-[var(--color-muted-ink)]">
                  {resolvedSecondaryIdentity}
                </p>
              </div>

              <Button
                href={SITE_ROUTES.contact}
                variant="outline"
                size="md"
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
              >
                {tAbout("leadership.founderCta")}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
