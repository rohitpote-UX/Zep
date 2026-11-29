import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "sm" | "md" | "lg" | "full";

export interface ContainerProps {
  readonly children: ReactNode;
  readonly size?: ContainerSize;
  readonly className?: string;
  readonly as?: ElementType;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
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
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-[var(--page-gutter)]",
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </Component>
  );
}
