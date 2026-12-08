import assert from "node:assert/strict";
import { log } from "node:console";
import { argv } from "node:process";
import { setTimeout } from "node:timers/promises";
import { URL } from "node:url";
import { siteOrigin } from "./app/lib/content/site-url.ts";

const local = argv.includes("--local");
const origin = local ? "http://127.0.0.1:41739" : siteOrigin;
const flagged = [
  "/",
  "/projects/",
  "/projects/alphora-signals/",
  "/projects/domio/",
];

async function get(path, status = 200) {
  const url = new URL(path, origin);
  assert.equal(url.origin, origin, `Unexpected smoke-test origin for ${path}`);
  const response = await globalThis.fetch(url, {
    redirect: "error",
    signal: globalThis.AbortSignal.timeout(10_000),
  });
  assert.equal(response.status, status, `${path}: unexpected HTTP status`);
  return response;
}

function tags(html, name) {
  return Array.from(
    html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi")),
    ([tag]) =>
      Object.fromEntries(
        Array.from(tag.matchAll(/([\w:-]+)="([^"]*)"/g), ([, key, value]) => [
          key,
          value,
        ]),
      ),
  );
}

async function smoke() {
  const sitemap = await (await get("/sitemap.xml")).text();
  const urls = Array.from(
    sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
    ([, url]) => new URL(url),
  );
  const paths = urls.map((url) => {
    assert.equal(url.origin, siteOrigin);
    assert.match(url.pathname, /\/$/);
    assert.equal(url.search + url.hash, "");
    return url.pathname;
  });
  assert.equal(new Set(paths).size, paths.length, "Duplicate sitemap routes");
  for (const path of flagged)
    assert.ok(paths.includes(path), `Missing sitemap route ${path}`);
  const robots = await (await get("/robots.txt")).text();
  assert.ok(
    robots.split(/\r?\n/).includes(`Sitemap: ${siteOrigin}/sitemap.xml`),
  );

  const pages = new Map(
    await Promise.all(
      paths.map(async (path) => {
        const html = await (await get(path)).text();
        assert.equal(
          tags(html, "link").find((tag) => tag.rel === "canonical")?.href,
          siteOrigin + path,
        );
        assert.match(html, /<h1\b/i, `${path}: missing static heading`);
        return [path, html];
      }),
    ),
  );

  const assetPaths = new Set();
  for (const path of flagged) {
    const html = pages.get(path);
    await (await get(`${path}_.data`)).arrayBuffer();
    for (const tag of tags(html, "link")) {
      if (
        ["stylesheet", "modulepreload", "icon"].includes(tag.rel) ||
        tag.as === "font"
      ) {
        assetPaths.add(tag.href);
      }
    }
    for (const tag of tags(html, "img")) {
      if (tag.src?.startsWith("/")) assetPaths.add(tag.src);
    }
    for (const tag of tags(html, "meta")) {
      if (tag.property !== "og:image") continue;
      const image = new URL(tag.content);
      if (image.origin === siteOrigin) assetPaths.add(image.pathname);
    }
  }
  const stylesheets = [...assetPaths].filter((path) => path.endsWith(".css"));
  await Promise.all(
    stylesheets.map(async (path) => {
      const css = await (await get(path)).text();
      for (const [, font] of css.matchAll(
        /url\(\s*["']?([^"'()\s]+\.woff2)["']?\s*\)/g,
      )) {
        const url = new URL(font, new URL(path, origin));
        assert.equal(
          url.origin,
          origin,
          "Fonts must be served by the portfolio",
        );
        assetPaths.add(url.pathname);
      }
    }),
  );
  assert.ok(
    [...assetPaths].some((path) => path.endsWith(".js")),
    "Missing local scripts",
  );
  assert.ok(
    [...assetPaths].some((path) => path.endsWith(".woff2")),
    "Missing local font",
  );
  assert.ok(
    [...assetPaths].some((path) => path.endsWith(".webp")),
    "Missing local cover images",
  );
  await Promise.all(
    Array.from(assetPaths, async (path) => {
      const response = await get(path);
      assert.doesNotMatch(
        response.headers.get("content-type") ?? "",
        /text\/html/i,
        `${path}: received a page instead of an asset`,
      );
      assert.ok(
        (await response.arrayBuffer()).byteLength > 0,
        `${path}: empty asset`,
      );
    }),
  );

  const recovery = await (
    await get("/projects/__pages-smoke-missing__/", 404)
  ).text();
  assert.match(recovery, /Page not found/);
  assert.ok(
    tags(recovery, "meta").some(
      (tag) => tag.name === "robots" && tag.content === "noindex",
    ),
  );
  for (const href of ["/", "/projects/"]) {
    assert.ok(
      tags(recovery, "a").some((tag) => tag.href === href),
      `Missing 404 recovery link to ${href}`,
    );
  }
  log(
    `Verified ${paths.length} published pages, ${assetPaths.size} assets, route data, sitemap, robots, and a real HTTP 404 at ${origin}.`,
  );
}

const attempts = local ? 1 : 6;
for (let attempt = 1; attempt <= attempts; attempt += 1) {
  try {
    await smoke();
    break;
  } catch (error) {
    if (attempt === attempts) throw error;
    log(
      `Smoke attempt ${attempt} did not pass. Retrying after Pages propagation.`,
      error.message,
    );
    await setTimeout(10_000);
  }
}
