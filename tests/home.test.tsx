import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HomePage } from "../app/features/home/home-page";
import { getHomepageData } from "../app/features/home/homepage-data";
import {
  createContentRepository,
  type PublishedContent,
} from "../app/lib/content/retrieval";

const empty: PublishedContent = {
  profile: null,
  experience: [],
  technologies: [],
  projects: [],
  articles: [],
};

function renderHome(data: PublishedContent) {
  return renderToStaticMarkup(
    <HomePage content={getHomepageData(createContentRepository(data))} />,
  );
}

describe("homepage", () => {
  it("shows the approved identity and working fallbacks when content is unavailable", () => {
    const html = renderHome(empty);

    expect(html).toContain("Senior Full-Stack Engineer");
    expect(html).toContain("Jorge Andrade");
    expect(html).toContain(
      "Building software that makes complex things simple.",
    );
    expect(html).toContain('href="#selected-work"');
    expect(html).toContain('id="selected-work"');
    expect(html).toContain('id="contact"');
    expect(html).toContain('href="https://github.com/Yorchi"');
    expect(html).not.toContain('id="experience-title"');
    expect(html).toContain('href="/resume/"');
    expect(html).not.toContain("<img");
  });

  it("features Alphora Signals without disturbing the remaining published order", () => {
    const projects: PublishedContent["projects"] = [
      ["first-project", "First fixture"],
      ["second-project", "Second fixture"],
      ["alphora-signals", "Alphora Signals"],
    ].map(([slug, title]) => ({
      metadata: {
        slug,
        title,
        status: "published",
        category: "SaaS",
        summary: "Fixture summary",
        stack: ["sample"],
        cover: { src: "/media/approved.svg", alt: "Approved fixture cover" },
      },
      pathname: `/projects/${slug}/`,
      html: "<p>Case study body stays out of the homepage view.</p>",
    }));

    const model = getHomepageData(
      createContentRepository({
        ...empty,
        projects,
        technologies: [
          { id: "sample", name: "Sample technology", group: "Sample group" },
        ],
      }),
    );
    const html = renderToStaticMarkup(<HomePage content={model} />);

    expect(model.projects.map(({ slug }) => slug)).toEqual([
      "alphora-signals",
      "first-project",
      "second-project",
    ]);
    expect(html).toContain('href="/projects/alphora-signals/"');
    expect(html).toContain('alt="Approved fixture cover"');
    expect(html).toContain("Sample technology");
    expect(html).not.toContain("Case study body stays out");
  });

  it("only presents career and contact actions supplied in structured data", () => {
    const html = renderHome({
      ...empty,
      profile: {
        name: "Fixture name",
        title: "Fixture title",
        introduction: "Approved fixture introduction",
        github: "https://github.com/example",
        location: "Fixture location",
        email: "fixture@example.com",
        linkedin: "https://www.linkedin.com/in/example",
        resumePdf: "/media/fixture.pdf",
      },
      experience: [
        {
          employer: "Fixture employer",
          role: "Fixture role",
          start: "2025-04",
          end: null,
          responsibilities: ["Fixture responsibility"],
        },
      ],
    });
    expect(html).not.toContain('href="/media/fixture.pdf"');
    expect(html).toContain('href="mailto:fixture@example.com"');
    expect(html).toContain('href="https://www.linkedin.com/in/example"');
    expect(html).toContain("Fixture location");
    expect(html).toContain("Fixture employer");
    expect(html).toMatch(/datetime="2025-04"/i);
  });
});
