import type { ComponentProps, ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
} & (
  | ({ variant?: "standard" | "featured"; href?: never } & Omit<
      ComponentProps<"div">,
      "children" | "className"
    >)
  | ({ variant: "interactive"; href: string } & Omit<
      ComponentProps<"a">,
      "children" | "className" | "href" | "aria-disabled"
    >)
);

const base =
  "min-w-0 border-(length:--border-rule) border-line-subtle wrap-anywhere";

export function Card(props: CardProps) {
  if (props.variant === "interactive") {
    const { variant, className = "", ...anchor } = props;
    return (
      <a
        {...anchor}
        data-variant={variant}
        className={`${base} card-transition block rounded-card bg-surface p-5 underline-offset-4 hover:border-line-control hover:bg-surface-hover active:bg-surface-active ${className}`}
      />
    );
  }

  const { variant = "standard", className = "", ...panel } = props;
  return (
    <div
      {...panel}
      className={`${base} ${variant === "featured" ? "rounded-feature bg-surface-raised p-6" : "rounded-card bg-surface p-5"} ${className}`}
    />
  );
}
