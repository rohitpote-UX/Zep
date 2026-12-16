import { Compass, HardHat, Languages, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

const TRUST_PILLARS = [
  {
    key: "services",
    Icon: Compass,
    tone: "bg-[var(--color-terracotta-tint)] border-[var(--color-terracotta)]/25",
    iconBg: "bg-[var(--color-terracotta-ink)] text-[#F4F1EA]",
  },
  {
    key: "strengths",
    Icon: ShieldCheck,
    tone: "bg-[var(--color-sage-tint)] border-[var(--color-basalt-green)]/25",
    iconBg: "bg-[var(--color-basalt-green)] text-[#F4F1EA]",
  },
  {
    key: "supervision",
    Icon: HardHat,
    tone: "bg-[var(--color-marigold-tint)] border-[var(--color-marigold)]/35",
    iconBg: "bg-[var(--color-marigold)] text-[#20211F]",
  },
  {
    key: "languages",
    Icon: Languages,
    tone: "bg-[var(--color-dusk-tint)] border-[var(--color-dusk)]/25",
    iconBg: "bg-[var(--color-dusk)] text-[#F4F1EA]",
  },
] as const;

/**
 * Rural-friendly scannable trust strip highlighting verified ZEP service breadth
 * and communication support immediately below the Hero fold.
 */
export function HeroTrustStrip() {
  const tStrip = useTranslations("home.trustStrip");

  return (
    <section
      aria-label={tStrip("regionLabel")}
      className="border-b border-[var(--color-line)] bg-[var(--color-paper)] py-6 sm:py-8"
    >
      <Container>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {TRUST_PILLARS.map(({ key, Icon, tone, iconBg }) => (
            <li
              key={key}
              className={cn(
                "flex items-center gap-3.5 border px-4 py-3.5",
                tone
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                  iconBg
                )}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#20211F]">
                  {tStrip(`items.${key}.title`)}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[#464842]">
                  {tStrip(`items.${key}.subtitle`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
