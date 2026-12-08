import { expect, test } from "@playwright/test";
import axe from "axe-core";

for (const colorScheme of ["light", "dark"] as const) {
  test(`published pages meet automated accessibility checks in ${colorScheme}`, async ({
    page,
    request,
  }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const xml = await (await request.get("/sitemap.xml")).text();
    const paths = Array.from(
      xml.matchAll(/<loc>https:\/\/yorchi\.github\.io([^<]+)<\/loc>/g),
      (match) => match[1],
    );
    expect(paths).toContain("/");

    for (const path of [...paths, "/missing/a11y-ci-test/"]) {
      await test.step(path, async () => {
        const recovery = path.startsWith("/missing/");
        expect((await page.goto(path))?.status()).toBe(recovery ? 404 : 200);
        if (!recovery)
          await expect(
            page.getByRole("combobox", { name: "Theme" }),
          ).toBeEnabled();
        await page.addScriptTag({ content: axe.source });
        const result = await page.evaluate(async () => {
          const { violations } = await (
            window as unknown as { axe: typeof axe }
          ).axe.run({
            runOnly: {
              type: "tag",
              values: [
                "wcag2a",
                "wcag2aa",
                "wcag21a",
                "wcag21aa",
                "wcag22aa",
                "best-practice",
              ],
            },
          });
          return {
            overflow: document.documentElement.scrollWidth - innerWidth,
            missingDimensions: Array.from(document.images)
              .filter(
                (image) =>
                  !Number(image.getAttribute("width")) ||
                  !Number(image.getAttribute("height")),
              )
              .map((image) => image.src),
            violations: violations.map(({ id, impact, nodes }) => ({
              id,
              impact,
              targets: nodes.map((node) => node.target),
            })),
          };
        });
        expect(result.overflow).toBeLessThanOrEqual(0);
        expect(result.missingDimensions).toEqual([]);
        expect(result.violations).toEqual([]);
      });
    }
  });
}
