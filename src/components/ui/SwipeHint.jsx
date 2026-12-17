import { ArrowRight, Hand } from "lucide-react";
import { useTranslations } from "use-intl";
import { cn } from "@/lib/utils";

/** Small "swipe to see more" cue shown above horizontal carousels on touch screens. */
export function SwipeHint({ className, tone = "light" }) {
  const tCommon = useTranslations("common");

  return (
    <p
      className={cn(
        "flex items-center gap-2 text-xs font-semibold",
        tone === "dark" ? "text-[#F4F1EA]/80" : "text-[var(--color-muted-ink)]",
        className,
      )}
    >
      <Hand
        aria-hidden="true"
        className="h-4 w-4 text-[var(--color-terracotta)]"
        strokeWidth={1.8}
      />
      <span>{tCommon("swipeHint")}</span>
      <ArrowRight
        aria-hidden="true"
        className="h-3.5 w-3.5 motion-safe:animate-[zep-nudge_1.6s_ease-in-out_infinite]"
        strokeWidth={1.8}
      />
    </p>
  );
}
