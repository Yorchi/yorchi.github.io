import type { ComponentProps, ReactNode } from "react";

type ButtonStyle = "primary" | "secondary" | "ghost";

const base =
  "control-transition inline-flex min-h-target max-w-full items-center justify-center gap-2 rounded-control border-(length:--border-rule) px-4 py-2 text-center text-small font-medium wrap-anywhere not-disabled:aria-pressed:border-line-control not-disabled:aria-pressed:bg-surface-selected not-disabled:aria-pressed:text-ink not-disabled:aria-pressed:underline disabled:cursor-not-allowed disabled:border-line-control disabled:bg-surface-disabled disabled:text-ink-disabled disabled:no-underline";

const styles: Record<ButtonStyle, string> = {
  primary:
    "border-transparent bg-accent text-on-accent not-disabled:not-aria-pressed:hover:bg-accent-hover not-disabled:not-aria-pressed:active:bg-accent-active",
  secondary:
    "border-line-control bg-surface text-ink not-disabled:not-aria-pressed:hover:bg-surface-hover not-disabled:not-aria-pressed:active:bg-surface-active",
  ghost:
    "border-transparent text-ink not-disabled:not-aria-pressed:hover:bg-surface-hover not-disabled:not-aria-pressed:active:bg-surface-active",
};

type ButtonProps = Omit<ComponentProps<"button">, "aria-label" | "children"> &
  (
    | { variant?: ButtonStyle; "aria-label"?: string; children: ReactNode }
    | { variant: "icon"; "aria-label": string; children: ReactNode }
  ) & { size?: "default" | "large" };

export function Button({
  variant = "primary",
  size = "default",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const dimensions =
    variant === "icon"
      ? "size-target p-0"
      : size === "large"
        ? "min-h-target-large"
        : "";
  return (
    <button
      {...props}
      type={type}
      className={`${base} ${styles[variant === "icon" ? "ghost" : variant]} ${dimensions} ${className}`}
    >
      {variant === "icon" ? (
        <span aria-hidden="true">{children}</span>
      ) : (
        children
      )}
    </button>
  );
}

type ButtonLinkProps = Omit<
  ComponentProps<"a">,
  "href" | "aria-disabled" | "aria-pressed"
> & {
  href: string;
  variant?: ButtonStyle;
  size?: "default" | "large";
};

export function ButtonLink({
  variant = "primary",
  size = "default",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={`${base} ${styles[variant]} ${size === "large" ? "min-h-target-large" : ""} ${className}`}
    />
  );
}
