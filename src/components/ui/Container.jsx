import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "max-w-[860px]",
  md: "max-w-[1180px]",
  lg: "max-w-[var(--container-width)]",
  full: "max-w-none",
};

export function Container({
  children,
  size = "lg",
  className,
  as: Component = "div",
}) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-[var(--page-gutter)]",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {children}
    </Component>
  );
}
