import type { ComponentProps, CSSProperties } from "react";

type GridProps = ComponentProps<"div">;

export function BentoGrid({ className = "", ...props }: GridProps) {
  return (
    <div
      {...props}
      className={`grid grid-cols-1 gap-bento-gap tablet:grid-cols-6 desktop:grid-cols-12 ${className}`}
    />
  );
}

type TabletSpan = 1 | 2 | 3 | 4 | 5 | 6;
type DesktopSpan = TabletSpan | 7 | 8 | 9 | 10 | 11 | 12;

type ItemProps = GridProps & {
  tablet?: TabletSpan;
  desktop?: DesktopSpan;
};

export function BentoItem({
  tablet = 6,
  desktop = 12,
  className = "",
  style,
  ...props
}: ItemProps) {
  const spans = {
    ...style,
    "--tablet-span": tablet,
    "--desktop-span": desktop,
  } as CSSProperties;

  return (
    <div
      {...props}
      style={spans}
      className={`min-w-0 tablet:col-span-(--tablet-span) desktop:col-span-(--desktop-span) ${className}`}
    />
  );
}
