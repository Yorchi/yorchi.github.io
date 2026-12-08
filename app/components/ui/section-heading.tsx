import type { ReactNode } from "react";

const typeStyles = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
};

type SectionHeadingProps = {
  title: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: keyof typeof typeStyles;
  description?: ReactNode;
  action?: ReactNode;
  id?: string;
};

export function SectionHeading({
  title,
  as: Heading = "h2",
  size = "h2",
  description,
  action,
  id,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 tablet:flex-row tablet:flex-wrap tablet:items-start">
      <div className="min-w-0 tablet:flex-[1_1_16rem]">
        <Heading id={id} className={`${typeStyles[size]} wrap-anywhere`}>
          {title}
        </Heading>
        {description && (
          <p className="mt-2 max-w-(--lead-measure) text-lead wrap-anywhere text-ink-muted">
            {description}
          </p>
        )}
      </div>
      {action && (
        <div className="min-w-0 max-w-full tablet:ms-auto">{action}</div>
      )}
    </div>
  );
}
