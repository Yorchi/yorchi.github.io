import type { ComponentProps } from "react";

const styles = {
  technology: "bg-surface-raised text-ink-muted",
  category: "bg-surface-raised text-ink",
  lifecycle: "border-line-subtle bg-surface text-ink-muted",
  positive: "bg-positive-bg text-positive-text",
  warning: "bg-warning-bg text-warning-text",
  critical: "bg-critical-bg text-critical-text",
};

type BadgeProps = ComponentProps<"span"> & {
  variant?: keyof typeof styles;
};

export function Badge({
  variant = "technology",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={`inline-block max-w-full rounded-badge border-(length:--border-rule) border-transparent px-2 py-1 align-middle text-caption font-medium wrap-anywhere ${styles[variant]} ${className}`}
    />
  );
}
