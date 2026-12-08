import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EngineeringCapabilities } from "../app/features/professional/engineering-capabilities";
import { ExperienceTimeline } from "../app/features/professional/experience-timeline";
import { groupTechnologies } from "../app/features/professional/group-technologies";
import { discoverContent } from "../app/lib/content/discovery";

describe("professional content", () => {
  it("groups capabilities in editorial order and renders each group as a list", () => {
    const groups = groupTechnologies(discoverContent().technologies);
    expect(groups.map(({ group }) => group)).toEqual([
      "Backend",
      "Frontend",
      "Software architecture",
      "Databases",
      "Infrastructure",
      "AI engineering",
    ]);
    expect(
      groups
        .find(({ group }) => group === "Databases")
        ?.items.map(({ name }) => name),
    ).toContain("PostgreSQL");
    const html = renderToStaticMarkup(
      <EngineeringCapabilities groups={groups} />,
    );
    expect(html).toContain("<ul");
    expect(html).not.toContain("progressbar");
  });

  it("preserves current employment, both Icalia stints, and year-only freelance dates", () => {
    const entries = discoverContent().experience;
    expect(entries[0]).toMatchObject({
      employer: "KMS Technology",
      start: "2025-12",
      end: null,
    });
    expect(entries.map(({ start }) => start)).toEqual(
      [...entries.map(({ start }) => start)].sort().reverse(),
    );
    expect(
      entries.filter(({ employer }) => employer === "Icalia Labs"),
    ).toHaveLength(2);
    expect(entries.at(-1)).toMatchObject({ start: "2010", end: "2019" });
    const html = renderToStaticMarkup(<ExperienceTimeline entries={entries} />);
    expect(html).toContain("to present");
    expect(html).toContain("2010");
    expect(html).not.toContain("2010-01");
    expect(html).toContain("Set up GitHub Actions pipelines");
  });

  it("supports a short homepage preview without changing the full entries", () => {
    const entries = discoverContent().experience.slice(0, 1);
    const html = renderToStaticMarkup(
      <ExperienceTimeline entries={entries} detail="summary" />,
    );
    expect(html).toContain("KMS Technology");
    expect(html).not.toContain("Builder.io");
    expect(entries[0].responsibilities.length).toBeGreaterThan(1);
  });
});
