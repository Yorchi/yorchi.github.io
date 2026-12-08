import { useId, type ComponentProps, type ReactNode } from "react";

const styles = {
  inline:
    "text-accent underline decoration-1 underline-offset-4 hover:decoration-2",
  navigation:
    "inline-flex min-h-target items-center text-ink underline-offset-4 hover:underline [&[aria-current]:not([aria-current=false])]:underline",
  external:
    "text-accent underline decoration-1 underline-offset-4 hover:decoration-2",
};

type LinkProps = Omit<
  ComponentProps<"a">,
  "href" | "target" | "rel" | "aria-disabled" | "children"
> & {
  href: string;
  children: ReactNode;
} & (
    | { variant?: "inline" | "navigation"; newTab?: never }
    | { variant: "external"; newTab?: boolean }
  );

export function Link({
  variant = "inline",
  newTab,
  className = "",
  "aria-describedby": describedBy,
  children,
  ...props
}: LinkProps) {
  const newTabId = useId();
  const description = newTab
    ? [describedBy, newTabId].filter(Boolean).join(" ")
    : describedBy;
  return (
    <a
      {...props}
      aria-describedby={description}
      className={`control-transition rounded-badge wrap-anywhere hover:text-accent-hover active:text-accent-active ${styles[variant]} ${className}`}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
      {variant === "external" && (
        <span aria-hidden="true" className="ms-1 inline-block">
          ↗
        </span>
      )}
      {newTab && (
        <span id={newTabId} hidden>
          Opens in a new tab
        </span>
      )}
    </a>
  );
}
