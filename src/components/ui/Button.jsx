import { Link } from "react-router";
import { cn } from "@/lib/utils";

const VARIANT_CLASSES = {
  primary:
    "bg-[var(--color-ink)] text-[var(--color-paper)] border border-[var(--color-ink)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-[#20211F]",
  secondary:
    "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-line)] hover:border-[var(--color-ink)]",
  accent:
    "bg-[var(--color-terracotta-ink)] text-[#F4F1EA] border border-[var(--color-terracotta-ink)] hover:bg-[#7D351A] hover:border-[#7D351A] hover:text-[#F4F1EA]",
  whatsapp:
    "bg-[var(--color-whatsapp)] text-[#20211F] border border-[var(--color-whatsapp)] font-semibold hover:bg-[#20BD5A] hover:border-[#20BD5A] hover:text-[#20211F]",
  outline:
    "bg-transparent text-[var(--color-ink)] border border-[var(--color-ink)]/35 hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] hover:border-[var(--color-ink)]",
  text: "bg-transparent text-[var(--color-ink)] border-b border-[var(--color-ink)]/40 hover:border-[var(--color-terracotta)] hover:text-[var(--color-terracotta-ink)] px-0 rounded-none",
};

const SIZE_CLASSES = {
  sm: "min-h-10 px-4 py-2 text-xs tracking-[0.12em]",
  md: "min-h-11 px-6 py-3 text-xs tracking-[0.14em]",
  lg: "min-h-13 px-8 py-4 text-sm tracking-[0.14em]",
};

const TEXT_SIZE_CLASSES = {
  sm: "py-1.5 text-xs tracking-[0.12em]",
  md: "py-2 text-xs tracking-[0.14em]",
  lg: "py-2.5 text-sm tracking-[0.14em]",
};

export function Button(props) {
  const {
    children,
    variant = "primary",
    size = "md",
    icon,
    disabled = false,
    className,
  } = props;

  const sizeClass =
    variant === "text" ? TEXT_SIZE_CLASSES[size] : SIZE_CLASSES[size];

  const sharedClasses = cn(
    "group inline-flex items-center justify-center gap-3 font-medium uppercase transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] select-none",
    VARIANT_CLASSES[variant],
    sizeClass,
    disabled && "pointer-events-none opacity-45",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5"
        >
          {icon}
        </span>
      ) : null}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = props;
    // Strip custom props before spreading onto DOM elements
    const safeProps = { ...anchorRest };
    delete safeProps.variant;
    delete safeProps.size;
    delete safeProps.icon;
    delete safeProps.disabled;
    delete safeProps.className;

    if (disabled) {
      return (
        <span aria-disabled="true" className={sharedClasses}>
          {content}
        </span>
      );
    }

    if (
      external ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")
    ) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          data-cursor="button"
          className={sharedClasses}
          {...safeProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        to={href}
        data-cursor="button"
        className={sharedClasses}
        {...safeProps}
      >
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = props;
  const safeButtonProps = { ...buttonRest };
  delete safeButtonProps.variant;
  delete safeButtonProps.size;
  delete safeButtonProps.icon;
  delete safeButtonProps.disabled;
  delete safeButtonProps.className;

  return (
    <button
      type={type}
      disabled={disabled}
      data-cursor={disabled ? undefined : "button"}
      className={sharedClasses}
      {...safeButtonProps}
    >
      {content}
    </button>
  );
}
