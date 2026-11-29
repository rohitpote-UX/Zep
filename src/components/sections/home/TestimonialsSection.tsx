import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { TestimonialItem } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { Button, Card, Container, RevealText, SectionHeading } from "@/components/ui";

export interface TestimonialsSectionProps {
  readonly testimonials: readonly TestimonialItem[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const tTest = useTranslations("home.testimonials");
  const approvedTestimonials = testimonials.filter((item) => item.approved);

  return (
    <section className="section-space">
      <Container>
        <SectionHeading
          eyebrow={tTest("eyebrow")}
          title={tTest("title")}
          alignment="split"
          description={
            approvedTestimonials.length > 0
              ? tTest("descriptionPublished")
              : tTest("descriptionPending")
          }
        />

        {approvedTestimonials.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {approvedTestimonials.map((item) => (
              <Card key={item.id} variant="elevated" padding="lg">
                <RevealText y={16}>
                  <blockquote className="font-display text-2xl leading-snug text-[var(--color-ink)] sm:text-3xl">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <footer className="mt-7 border-t border-[var(--color-line)] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink)]">
                      {item.author}
                    </p>
                    {item.role || item.projectName ? (
                      <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
                        {[item.role, item.projectName].filter(Boolean).join(" · ")}
                      </p>
                    ) : null}
                  </footer>
                </RevealText>
              </Card>
            ))}
          </div>
        ) : (
          <Card
            variant="outlined"
            padding="lg"
            className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-8">
              <p className="text-eyebrow text-[var(--color-accent-ink)]">
                {tTest("emptyEyebrow")}
              </p>
              <p className="mt-3 text-base text-[var(--color-ink)]">
                {tTest("emptyBody")}
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Button
                href={SITE_ROUTES.contact}
                variant="outline"
                size="md"
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
              >
                {tTest("requestReferences")}
              </Button>
            </div>
          </Card>
        )}
      </Container>
    </section>
  );
}
