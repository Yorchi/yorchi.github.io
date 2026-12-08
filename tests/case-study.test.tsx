import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CaseStudy } from "../app/features/projects/case-study";
import { ProjectCard } from "../app/features/projects/project-card";
import { toProjectCard } from "../app/features/projects/project-data";
import {
  projectSchema,
  type Project,
  type PublicEntry,
} from "../app/lib/content/contracts";
import { renderMdx } from "../app/lib/content/mdx";

const cover = { src: "/media/example.svg", alt: "Example application" };
const base: Project = {
  title: "Example project",
  slug: "example",
  summary: "Example summary",
  status: "published",
  category: "SaaS",
  stack: ["example"],
  cover,
  socialImage: cover,
};

function entry(metadata: Project = base): PublicEntry<Project> {
  return {
    metadata,
    pathname: "/projects/example/",
    html: "<p>MDX content.</p>",
  };
}

describe("case study", () => {
  it("omits empty sections and treats publication separately from planned development", () => {
    const planned = entry({
      ...base,
      lifecycle: "Planned",
      repository: { visibility: "private" },
      media: [cover],
    });
    const html = renderToStaticMarkup(<CaseStudy entry={planned} stack={[]} />);
    expect(html).toContain("Planned");
    expect(html).toContain("Source code is private.");
    expect(html).not.toContain("Source repository");
    expect(html).not.toContain("Screenshots");
    expect(html).not.toContain("Case study contents");
    expect(html).not.toContain("case-outcomes");
    const card = renderToStaticMarkup(
      <ProjectCard
        project={toProjectCard(planned, () => undefined)}
        heading="h2"
      />,
    );
    expect(card).toContain("<h2");
    expect(card).toContain("Planned");
    expect(card).toContain('href="/projects/example/"');
  });

  it("uses the same anchors for the contents, MDX headings, and optional sections", async () => {
    const body = await renderMdx(
      {
        source: "example.mdx",
        body: "## Design\n\n### Integration\n\n## Design\n\n## Café",
      },
      () => {},
    );
    expect(body.headings.map(({ id }) => id)).toEqual([
      "section-design",
      "section-integration",
      "section-design-2",
      "section-cafe",
    ]);

    const metadata = projectSchema.parse({
      ...base,
      media: [cover, { src: "/media/screens.svg", alt: "Screen detail" }],
      architecture: {
        diagram: { src: "/media/flow.svg", alt: "Browser and API diagram" },
        explanation: "The browser calls the API, which reads project records.",
      },
      decisions: [
        {
          title: "Build-time rendering",
          decision: "Generate HTML",
          rationale: "Serve documents directly",
        },
      ],
      outcomes: [{ summary: "Verified result", verified: true }],
    });
    const html = renderToStaticMarkup(
      <CaseStudy entry={{ ...entry(metadata), ...body }} stack={[]} />,
    );
    for (const id of [
      "section-design",
      "section-integration",
      "section-design-2",
      "case-screenshots",
      "case-architecture",
      "case-decisions",
      "case-outcomes",
    ]) {
      expect(html).toContain(`href="#${id}"`);
      expect(html).toContain(`id="${id}"`);
    }
    expect(html).toContain('alt="Browser and API diagram"');
    expect(html).toContain("The browser calls the API");
    expect(html).not.toContain("case-links");
  });

  it("requires a textual architecture explanation and a URL only for public repositories", () => {
    expect(
      projectSchema.safeParse({ ...base, architecture: { diagram: cover } })
        .success,
    ).toBe(false);
    expect(
      projectSchema.safeParse({
        ...base,
        repository: { visibility: "private" },
      }).success,
    ).toBe(true);
    expect(
      projectSchema.safeParse({ ...base, repository: { visibility: "public" } })
        .success,
    ).toBe(false);
  });
});
