import type { Experience } from "../../lib/content/contracts";

const careerMonth = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function CareerDate({ value }: { value: string }) {
  if (value.length === 4) return value;

  const label = careerMonth.format(new Date(`${value}-01T00:00:00Z`));

  return <time dateTime={value}>{label}</time>;
}

export function ExperienceTimeline({
  entries,
  detail = "full",
}: {
  entries: readonly Experience[];
  detail?: "summary" | "full";
}) {
  return (
    <ol className="experience-timeline divide-y divide-line-subtle border-y border-line-subtle">
      {entries.map(({ employer, role, start, end, responsibilities }) => (
        <li
          key={`${employer}:${role}:${start}`}
          className="grid gap-2 py-5 tablet:grid-cols-[11rem_minmax(0,1fr)] tablet:gap-6"
        >
          <p
            className={`text-caption tabular-nums text-ink-muted ${detail === "full" ? "font-mono" : ""}`}
          >
            <CareerDate value={start} /> to{" "}
            {end === null ? "present" : <CareerDate value={end} />}
          </p>
          <div className="min-w-0 space-y-1">
            <h3 className="text-h3">{role}</h3>
            <p className="text-small font-medium">{employer}</p>
            {detail === "summary" ? (
              <p className="max-w-reading text-ink-muted">
                {responsibilities[0]}
              </p>
            ) : (
              <ul className="mt-3 max-w-reading list-disc space-y-1 ps-5 text-ink-muted">
                {responsibilities.map((responsibility, index) => (
                  <li key={index}>{responsibility}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
