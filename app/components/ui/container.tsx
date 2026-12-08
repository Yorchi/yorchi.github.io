import type { ComponentProps } from "react";

type ContainerProps = ComponentProps<"div"> & {
  measure?: "site" | "reading";
};

export function Container({
  measure = "site",
  className = "",
  ...props
}: ContainerProps) {
  const maxWidth =
    measure === "reading"
      ? "max-w-[calc(var(--reading-width)+var(--page-gutter)*2)]"
      : "max-w-[calc(var(--site-width)+var(--page-gutter)*2)]";

  return (
    <div
      {...props}
      className={`mx-auto w-full px-gutter ${maxWidth} ${className}`}
    />
  );
}
