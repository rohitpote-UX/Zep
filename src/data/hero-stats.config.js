/**
 * Centralized configuration for Home hero statistics.
 * Keep all numeric figures, approval flags, and timing controls here rather
 * than hardcoding values in JSX components.
 */
export const heroStatsConfig = {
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
      value: 8,
      decimals: 0,
      suffix: "+",
      maxDisplayValue: "8+",
      approved: true,
      source: "Confirmed by client",
      reviewCount: null,
      verifiedAt: "2026-12-16",
      labelKey: "items.experience.label",
    },
    {
      id: "projects",
      value: 15,
      decimals: 0,
      suffix: "+",
      maxDisplayValue: "15+",
      approved: true,
      source: "Confirmed by client",
      reviewCount: null,
      verifiedAt: "2026-12-16",
      labelKey: "items.projects.label",
    },
    {
      id: "rating",
      value: 4.5,
      decimals: 1,
      suffix: "",
      maxDisplayValue: "4.5",
      approved: true,
      source: "Confirmed by client",
      reviewCount: 1,
      verifiedAt: "2026-12-16",
      labelKey: "items.rating.label",
    },
  ],
};

/**
 * Formats a stat value cleanly with fixed decimal precision so decimal counters
 * never drop trailing `.0` during interpolation.
 */
export function formatHeroStatValue(value, decimals) {
  if (decimals === 1) {
    return value.toFixed(1);
  }
  return Math.round(value).toString();
}

/**
 * Enforces publication safeguards: only approved entries are shown, and ratings
 * require non-empty source, positive review count, and verification date.
 */
export function getApprovedHeroStats(config = heroStatsConfig) {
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
