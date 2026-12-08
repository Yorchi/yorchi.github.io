import { expect, test } from "@playwright/test";

test("home renders its role and working entry points", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    main.getByText("Senior Full-Stack Engineer", { exact: true }),
  ).toBeVisible();
  await expect(main.getByRole("link", { name: "View résumé" })).toHaveAttribute(
    "href",
    "/resume/",
  );
  const primary = main.getByRole("link", { name: "Explore selected work" });
  await primary.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#selected-work$/);
  await expect(page.locator("#selected-work")).toBeFocused();
});

test("published nested routes work directly, after refresh, and without JavaScript", async ({
  page,
  browser,
  baseURL,
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const nested = Array.from(
    xml.matchAll(
      /<loc>https:\/\/yorchi\.github\.io(\/(?:projects|writing)\/[^/]+\/)<\/loc>/g,
    ),
    (match) => match[1],
  );
  expect(nested).toContain("/projects/alphora-signals/");
  expect(nested).toContain("/projects/domio/");

  const noJs = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const staticPage = await noJs.newPage();
    for (const path of nested) {
      expect((await staticPage.goto(path))?.status()).toBe(200);
      await expect(
        staticPage.getByRole("main").getByRole("heading", { level: 1 }),
      ).toBeVisible();
      await expect(
        staticPage.getByRole("navigation", { name: "Primary" }),
      ).toBeVisible();
    }
  } finally {
    await noJs.close();
  }

  await page.goto("/projects/alphora-signals/");
  expect((await page.reload())?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { name: "Alphora Signals", level: 1 }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://yorchi.github.io/projects/alphora-signals/",
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Alphora Signals",
  );
  const image = page.locator('meta[property="og:image"]');
  await expect(image).toHaveAttribute(
    "content",
    "https://yorchi.github.io/media/alphora-signals/social.png",
  );
  expect(
    (await request.get("/media/alphora-signals/social.png")).headers()[
      "content-type"
    ],
  ).toBe("image/png");
});

test("theme survives refresh and system mode follows the OS", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  const select = page.getByRole("combobox", { name: "Theme" });
  await select.selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(select).toHaveValue("dark");
  const background = () =>
    page
      .locator("body")
      .evaluate((body) => getComputedStyle(body).backgroundColor);
  await select.selectOption("system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "system");
  const light = await background();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect.poll(background).not.toBe(light);
  await page.emulateMedia({ colorScheme: "light" });
  await expect.poll(background).toBe(light);
});

test("responsive primary navigation supports keyboard focus and client navigation", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.getByRole("combobox", { name: "Theme" }).waitFor();
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const nav = page.getByRole("navigation", { name: "Primary" });
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  if (isMobile) {
    await expect(menu).toBeEnabled();
    await expect(nav).toBeHidden();
    await menu.focus();
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Tab");
    await expect(nav.getByRole("link", { name: "Home" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(nav).toBeHidden();
    await page.keyboard.press("Space");
  } else {
    await expect(menu).toBeHidden();
    await expect(nav).toBeVisible();
  }

  await nav.getByRole("link", { name: "Work" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/$/);
  await expect(
    page.getByRole("heading", { name: "Projects", level: 1 }),
  ).toBeFocused();
  if (isMobile) await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.goBack();
  await expect(
    page.getByRole("main").getByRole("heading", { level: 1 }),
  ).toBeVisible();
});

test("unknown paths return a real static 404 with recovery links", async ({
  page,
}) => {
  for (const path of [
    "/projects/unknown-ci-test/",
    "/writing/unknown-ci-test/",
    "/nested/unknown-ci-test/",
  ]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page not found", level: 1 }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex",
    );
  }
  await page.getByRole("main").getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/projects\/$/);
});

test("résumé prints without navigation and Contact exposes configured links", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute("data-print-requested", "");
  });
  await page.goto("/resume/");
  await expect(
    page.getByRole("heading", { name: "Jorge Andrade", level: 1 }),
  ).toBeVisible();
  const print = page.getByRole("button", { name: "Print résumé" });
  await expect(print).toBeVisible();
  await print.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("body")).toHaveAttribute(
    "data-print-requested",
    "",
  );
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("banner")).toBeHidden();
  await expect(page.getByRole("contentinfo")).toBeHidden();
  await expect(print).toBeHidden();
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  await page.emulateMedia({ media: "screen" });

  await page.goto("/contact/");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { name: "Contact" })).toBeVisible();
  await expect(
    main.getByRole("link", { name: /github\.com\/Yorchi/i }),
  ).toHaveAttribute("href", "https://github.com/Yorchi");
  // The approved profile has no public email. Both clipboard paths use safe component fixtures.
  await expect(
    main.getByRole("button", { name: "Copy email address" }),
  ).toHaveCount(0);
});
