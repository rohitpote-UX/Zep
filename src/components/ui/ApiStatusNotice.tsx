import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SITE_ROUTES } from "@/lib/constants";
import { Card } from "./Card";

export interface ApiStatusNoticeProps {
  readonly contextLabel?: string;
}

/**
 * Honest production resilience banner displayed when the Laravel API is
 * temporarily unreachable, avoiding silent placeholder substitution.
 */
export function ApiStatusNotice({
  contextLabel = "Live records",
}: ApiStatusNoticeProps) {
  const tErrors = useTranslations("errors");
  const tCommon = useTranslations("common");

  return (
    <Card
      variant="outlined"
      padding="md"
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-ink)]"
          strokeWidth={1.5}
        />
        <div>
          <p className="text-sm font-medium text-[var(--color-ink)]">
            {tErrors("apiUnavailableTitle", { contextLabel })}
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted-ink)]">
            {tErrors("apiUnavailableBody")}
          </p>
        </div>
      </div>

      <Link
        href={SITE_ROUTES.contact}
        className="inline-flex min-h-10 shrink-0 items-center gap-2 border border-[var(--color-line)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
      >
        <span>{tCommon("contactStudio")}</span>
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
      </Link>
    </Card>
  );
}
