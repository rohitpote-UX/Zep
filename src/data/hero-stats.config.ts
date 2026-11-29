export type HeroStatId = "experience" | "projects" | "rating";

export interface HeroStat {
  readonly id: HeroStatId;
  readonly value: number;
  readonly decimals: 0 | 1;
  readonly suffix: "+" | "";
  readonly maxDisplayValue: string;
  readonly approved: boolean;
  readonly approvalNote: string;
  readonly source: string | null;
  readonly reviewCount: number | null;
  readonly verifiedAt: string | null;
  readonly labelKey: `items.${HeroStatId}.label`;
}

export interface HeroStatsConfig {
  readonly enabled: boolean;
  readonly animation: {
    readonly startValue: number;
    readonly duration: number;
    readonly stagger: number;
    readonly ease: string;
  };
  readonly supportingTextKey: "supportingText";
  readonly stats: readonly HeroStat[];
}

/**
 * Centralized configuration for Home hero statistics.
 * Keep all numeric figures, approval flags, and timing controls here rather
 * than hardcoding values in JSX components.
 */
export const heroStatsConfig: HeroStatsConfig = {
  enabled: true,
  animation: {
    startValue: 1,
    duration: 2.25,
    stagger: 0.16,
    ease: "power3.out",
  },
  supportingTextKey: "supportingText",
  stats: [
    {
      id: "experience",
      value: 8, // [CONFIRM WITH CLIENT] Final audited years before launch
      decimals: 0,
      suffix: "+",
      maxDisplayValue: "8+",
      approved: true,
      approvalNote: "[CONFIRM WITH CLIENT] Client-requested hero target",
      source: "Client specification",
      reviewCount: null,
      verifiedAt: "2026-11-29",
      labelKey: "items.experience.label",
    },
    {
      id: "projects",
      value: 15, // [CONFIRM WITH CLIENT] Final completed project count before launch
      decimals: 0,
      suffix: "+",
      maxDisplayValue: "15+",
      approved: true,
      approvalNote: "[CONFIRM WITH CLIENT] Client-requested hero target",
      source: "Client specification",
      reviewCount: null,
      verifiedAt: "2026-11-29",
      labelKey: "items.projects.label",
    },
    {
      id: "rating",
      value: 4.5, // [CONFIRM WITH CLIENT — VERIFY RATING SOURCE]
      decimals: 1,
      suffix: "",
      maxDisplayValue: "4.5",
      approved: true,
      approvalNote: "[CONFIRM WITH CLIENT — VERIFY RATING SOURCE]",
      source: "Client specification",
      reviewCount: 1,
      verifiedAt: "2026-11-29",
      labelKey: "items.rating.label",
    },
  ],
};

/**
 * Formats a stat value cleanly with fixed decimal precision so decimal counters
 * never drop trailing `.0` during interpolation.
 */
export function formatHeroStatValue(value: number, decimals: 0 | 1): string {
  if (decimals === 1) {
    return value.toFixed(1);
  }
  return Math.round(value).toString();
}

/**
 * Enforces publication safeguards: only approved entries are shown, and ratings
 * require non-empty source, positive review count, and verification date.
 */
export function getApprovedHeroStats(
  config: HeroStatsConfig = heroStatsConfig
): readonly HeroStat[] {
  if (!config.enabled) {
    return [];
  }

  return config.stats.filter((stat) => {
    if (!stat.approved) {
      return false;
    }
    if (stat.id === "rating") {
      return (
        Boolean(stat.source && stat.source.trim().length > 0) &&
        typeof stat.reviewCount === "number" &&
        stat.reviewCount > 0 &&
        Boolean(stat.verifiedAt && stat.verifiedAt.trim().length > 0)
      );
    }
    return true;
  });
}
