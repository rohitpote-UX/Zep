import { cn } from "@/lib/utils";
import { RevealText } from "./RevealText";

export type SectionHeadingAlignment = "left" | "center" | "split";
export type SectionHeadingTheme = "light" | "dark" | "inherit";

export interface SectionHeadingProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly alignment?: SectionHeadingAlignment;
  readonly theme?: SectionHeadingTheme;
  readonly as?: "h1" | "h2" | "h3";
  readonly className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  alignment = "left",
  theme = "inherit",
  as: HeadingTag = "h2",
  className,
}: SectionHeadingProps) {
  const headingScaleClass =
    HeadingTag === "h1"
      ? "text-h1"
      : HeadingTag === "h3"
        ? "text-h3"
        : "text-h2";

  const isSplit = alignment === "split";
  const isCentered = alignment === "center";

  return (
    <div
      data-theme={theme === "inherit" ? undefined : theme}
      className={cn(
        "w-full",
        isCentered && "mx-auto max-w-3xl text-center",
        isSplit &&
          "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10",
        className
      )}
    >
      <div className={cn(isSplit && "lg:col-span-7")}>
        {eyebrow ? (
          <RevealText y={14}>
            <p className="text-eyebrow mb-4 text-[var(--color-terracotta-ink)]">
              {eyebrow}
            </p>
          </RevealText>
        ) : null}

        <RevealText delay={0.05} y={24}>
          <HeadingTag
            className={cn(headingScaleClass, "text-[var(--color-ink)]")}
          >
            {title}
          </HeadingTag>
        </RevealText>
      </div>

      {description ? (
        <RevealText
          delay={0.12}
          y={18}
          className={cn(
            isSplit ? "lg:col-span-5 lg:pb-1" : "mt-5 max-w-2xl",
            isCentered && "mx-auto"
          )}
        >
          <p className="text-[var(--color-muted-ink)]">{description}</p>
        </RevealText>
      ) : null}
    </div>
  );
}
