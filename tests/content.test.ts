import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { discoverContent, locateAsset } from "../app/lib/content/discovery";
import { renderMdx } from "../app/lib/content/mdx";
import { createContentRepository } from "../app/lib/content/retrieval";

const fixtureData = {
  profile: null,
  experience: [],
  technologies: [
    { id: "example-tech", name: "Example tech", group: "Example" },
  ],
};

const article = {
  slug: "entry",
  title: "Fixture entry",
  summary: "A fixture summary",
  status: "published",
  publishedAt: "2025-01-10",
};

const media = { src: "/media/example.svg", alt: "Fixture image" };
const project = {
  ...article,
  publishedAt: undefined,
  category: "SaaS",
  stack: ["example-tech"],
  cover: media,
  socialImage: media,
};

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "yorchi-content-test-"));
});

afterEach(() => rmSync(root, { recursive: true, force: true }));

function write(pathname: string, source: string) {
  const file = join(root, pathname);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, source);
}

function mdx(pathname: string, metadata: object, body = "Fixture body.") {
  write(
    `app/content/${pathname}`,
    `---\n${JSON.stringify(metadata)}\n---\n${body}\n`,
  );
}

describe("content inventory", () => {
  it("sorts features and articles, filters drafts and builds canonical paths", () => {
    write("app/content/assets/example.svg", "<svg/>");
    write("app/content/assets/draft.svg", "<svg/>");
    mdx("projects/a.mdx", { ...project, slug: "unranked" });
    mdx("projects/nested/z.mdx", {
      ...project,
      slug: "featured",
      featuredOrder: 0,
    });
    mdx(
      "projects/d.mdx",
      {
        ...project,
        slug: "draft",
        status: "draft",
        cover: { ...media, src: "/media/draft.svg" },
      },
      "Draft sentinel.",
    );
    mdx("articles/a.mdx", { ...article, slug: "earlier" });
    mdx("articles/b.mdx", {
      ...article,
      slug: "later",
      publishedAt: "2025-02-01",
    });
    mdx("articles/c.mdx", {
      ...article,
      slug: "also-later",
      publishedAt: "2025-02-01",
    });

    const inventory = discoverContent(root, fixtureData);
    expect(inventory.paths).toEqual([
      "/",
      "/projects/",
      "/about/",
      "/resume/",
      "/contact/",
      "/writing/",
      "/projects/featured/",
      "/projects/unranked/",
      "/writing/also-later/",
      "/writing/later/",
      "/writing/earlier/",
    ]);
    expect(Array.from(inventory.assets.keys())).toEqual(["/media/example.svg"]);
    expect(JSON.stringify(inventory)).not.toContain("Draft sentinel.");
  });

  it("leaves writing unavailable when there are only drafts", () => {
    mdx(
      "articles/plan.mdx",
      { ...article, status: "draft", publishedAt: undefined },
      "Uncompiled draft.",
    );
    expect(discoverContent(root, fixtureData).paths).toEqual([
      "/",
      "/projects/",
      "/about/",
      "/resume/",
      "/contact/",
    ]);
  });

  it("rejects duplicate slugs within a collection, including drafts", () => {
    mdx("articles/one.mdx", article);
    mdx("articles/two.mdx", { ...article, status: "draft" });
    expect(() => discoverContent(root, fixtureData)).toThrow(
      /articles\/two\.mdx: duplicate slug "entry" already declared in app\/content\/articles\/one\.mdx/,
    );
  });

  it("reports file and metadata field for missing published requirements", () => {
    mdx("articles/bad.mdx", { ...article, publishedAt: undefined });
    expect(() => discoverContent(root, fixtureData)).toThrow(
      /articles\/bad\.mdx[\s\S]*publishedAt: Required/,
    );
  });

  it("reports missing project media and unknown technology references", () => {
    mdx("projects/bad.mdx", project);
    expect(() => discoverContent(root, fixtureData)).toThrow(
      /projects\/bad\.mdx: cover\.src: missing asset "\/media\/example\.svg"/,
    );

    mdx("projects/bad.mdx", { ...project, stack: ["missing-tech"] });
    expect(() => discoverContent(root, fixtureData)).toThrow(
      /projects\/bad\.mdx: stack\.0 references unknown technology "missing-tech"/,
    );
  });

  it("names the contract and nested field for invalid professional data", () => {
    const experience = [
      {
        employer: "Fixture employer",
        role: "Fixture role",
        start: "2025-06",
        end: "2025-05",
        responsibilities: ["Fixture responsibility"],
      },
    ];
    expect(() => discoverContent(root, { ...fixtureData, experience })).toThrow(
      /app\/data\/experience\.ts[\s\S]*0\.end: End month/,
    );
  });
});

describe("MDX bodies", () => {
  it("estimates prose reading time and renders fenced code as focusable text", async () => {
    const { html, readingMinutes } = await renderMdx(
      {
        source: "app/content/articles/example.mdx",
        body:
          "word ".repeat(220).trim() +
          "\n\n```html\n" +
          "<script> ".repeat(220) +
          "\n```",
      },
      () => {},
    );
    expect(readingMinutes).toBe(1);
    expect(html).toMatch(/<pre[^>]*tabindex="0"[^>]*aria-label="Code block"/);
    expect(html).toContain('<code class="language-html">&lt;script&gt;');
    expect(html).not.toContain("<script>");
  });

  it("renders readable HTML and checks Markdown reference images and JSX sources", async () => {
    write("app/content/assets/example.svg", "<svg/>");
    const assets: string[] = [];
    const { html, headings } = await renderMdx(
      {
        source: "app/content/projects/example.mdx",
        body: '## Technical detail\n\n![Fixture][cover]\n\n[cover]: /media/example.svg\n\n<figure><img src="/media/example.svg" alt="Fixture detail" /></figure>',
      },
      (url, context) => assets.push(locateAsset(root, url, context)),
    );
    expect(html).toMatch(
      /<h2[^>]+id="section-technical-detail"[^>]*>Technical detail<\/h2>/,
    );
    expect(headings).toEqual([
      { id: "section-technical-detail", label: "Technical detail", level: 2 },
    ]);
    expect(html).toContain('alt="Fixture detail"');
    expect(assets).toEqual([
      join(root, "app/content/assets/example.svg"),
      join(root, "app/content/assets/example.svg"),
    ]);
  });

  it("fails on missing body media with source and body line", async () => {
    await expect(
      renderMdx(
        {
          source: "app/content/articles/example.mdx",
          body: "![Missing](/media/missing.svg)",
        },
        (url, context) => {
          locateAsset(root, url, context);
        },
      ),
    ).rejects.toThrow(/articles\/example\.mdx: MDX body line 1: missing asset/);
  });

  it("rejects executable MDX before evaluation", async () => {
    await expect(
      renderMdx(
        {
          source: "app/content/articles/example.mdx",
          body: '{ (() => { throw new Error("execution sentinel"); })() }',
        },
        () => {},
      ),
    ).rejects.toThrow(/JavaScript expressions are not supported/);
  });
});

describe("published content retrieval", () => {
  it("retrieves entries, technology, and experience while keeping list order isolated", () => {
    write("app/content/assets/example.svg", "<svg/>");
    mdx("projects/featured.mdx", project);
    mdx("articles/public.mdx", article);
    mdx("articles/hidden.mdx", { ...article, slug: "hidden", status: "draft" });
    const { profile, projects, articles, experience, technologies } =
      discoverContent(root, fixtureData);
    const repository = createContentRepository({
      profile,
      experience,
      technologies,
      projects: projects.map(({ metadata, pathname }) => ({
        metadata,
        pathname,
        html: "<p>Project fixture</p>",
      })),
      articles: articles.map(({ metadata, pathname }) => ({
        metadata,
        pathname,
        html: "<p>Article fixture</p>",
      })),
    });

    expect(repository.getProject("entry")?.pathname).toBe("/projects/entry/");
    expect(repository.getArticle("entry")?.pathname).toBe("/writing/entry/");
    expect(repository.getEntry("writing", "hidden")).toBeUndefined();
    expect(repository.getTechnology("example-tech")?.group).toBe("Example");
    expect(repository.getProfile()).toBeNull();
    expect(repository.listExperience()).toEqual([]);
    expect(repository.listTechnologies()).toHaveLength(1);
    expect(repository.listProjects()).toHaveLength(1);
    repository.listArticles().pop();
    expect(repository.listArticles()).toHaveLength(1);
  });
});
