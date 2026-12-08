import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, expect, it } from "vitest";
import { build } from "vite";
import { discoverContent } from "../app/lib/content/discovery";
import { portfolioContent } from "../app/lib/content/vite-content";

let root: string | undefined;
afterEach(async () => {
  if (root) await rm(root, { recursive: true, force: true });
});

it("excludes draft routes, bodies, and draft-only images from a production content bundle", async () => {
  root = await mkdtemp(join(tmpdir(), "yorchi-publication-"));
  const fixtureRoot = root;
  async function write(filename: string, content: string) {
    const file = join(fixtureRoot, filename);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, content);
  }

  const draft = `---
slug: excluded-fixture
title: Excluded draft fixture
summary: A draft for testing publication filtering.
status: draft
socialImage:
  src: /media/excluded-fixture.svg
  alt: Draft fixture image
---

DraftBodySentinel
`;
  await write("app/content/articles/draft.mdx", draft);
  await write("app/content/assets/excluded-fixture.svg", "<svg/>");
  expect(
    discoverContent(root).paths.some((path) => path.startsWith("/writing")),
  ).toBe(false);

  await write(
    "app/content/articles/published.mdx",
    `---
slug: public-fixture
title: Published fixture
summary: A public fixture for testing the content bundle.
status: published
publishedAt: "2026-01-01"
socialImage:
  src: /media/public-fixture.svg
  alt: Public fixture image
---

PublicBodySentinel
`,
  );
  await write("app/content/assets/public-fixture.svg", "<svg/>");
  await write(
    "fixture.js",
    'export { publishedContent } from "virtual:yorchi-content";',
  );

  const { paths } = discoverContent(root);
  expect(paths).toContain("/writing/public-fixture/");
  expect(paths).not.toContain("/writing/excluded-fixture/");

  const result = await build({
    configFile: false,
    root,
    logLevel: "silent",
    plugins: [portfolioContent(root)],
    build: { write: false, lib: { entry: "fixture.js", formats: ["es"] } },
  });
  const bundles = Array.isArray(result) ? result : [result];
  const outputs = bundles.flatMap((bundle) => {
    if (!("output" in bundle)) throw new Error("Expected library build output");
    return bundle.output;
  });
  expect(
    outputs.some((item) => item.fileName === "media/public-fixture.svg"),
  ).toBe(true);
  expect(
    outputs.some((item) => item.fileName === "media/excluded-fixture.svg"),
  ).toBe(false);
  const code = outputs
    .map((item) => (item.type === "chunk" ? item.code : ""))
    .join("\n");
  expect(code).toContain("PublicBodySentinel");
  expect(code).not.toMatch(
    /DraftBodySentinel|Excluded draft fixture|excluded-fixture/,
  );
});
