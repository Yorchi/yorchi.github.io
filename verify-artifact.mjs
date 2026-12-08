import assert from "node:assert/strict";
import { log } from "node:console";
import { globSync, readFileSync, statSync } from "node:fs";
import { join, sep } from "node:path";
import { env } from "node:process";
import { URL } from "node:url";
import { JSDOM } from "jsdom";
import { discoverContent } from "./app/lib/content/discovery.ts";
import { canonicalUrl, siteOrigin } from "./app/lib/content/site-url.ts";

const root = env.PORTFOLIO_STATIC_DIR ?? "build/client";
const { paths } = discoverContent();
const expected = paths.map(canonicalUrl).sort();
const read = (file) => readFileSync(join(root, file), "utf8");

const sitemap = new JSDOM(read("sitemap.xml"), {
  contentType: "application/xml",
});
try {
  assert.deepEqual(
    Array.from(
      sitemap.window.document.querySelectorAll("url > loc"),
      (element) => element.textContent,
    ).sort(),
    expected,
    "Sitemap must contain exactly the published canonical routes",
  );
} finally {
  sitemap.window.close();
}

assert.deepEqual(
  globSync("**/index.html", { cwd: root })
    .map((file) =>
      canonicalUrl(
        "/" +
          file
            .split(sep)
            .join("/")
            .replace(/index\.html$/, ""),
      ),
    )
    .sort(),
  expected,
  "Generated index HTML must match the published route inventory",
);
assert.ok(
  read("robots.txt")
    .split(/\r?\n/)
    .includes(`Sitemap: ${canonicalUrl("/sitemap.xml")}`),
  "robots.txt should advertise the canonical sitemap",
);

for (const pathname of paths) {
  const file = join(pathname, "index.html");
  assert.ok(
    statSync(join(root, pathname, "_.data")).size > 0,
    `${pathname}: missing route data`,
  );
  const { window } = new JSDOM(read(file));
  try {
    const { document } = window;
    assert.equal(
      document.querySelectorAll("main h1").length,
      1,
      `${pathname}: expected one main heading`,
    );
    for (const element of document.querySelectorAll(
      'img[src], script[src], link[rel="stylesheet"][href], link[rel="modulepreload"][href], link[rel="icon"][href], link[as="font"][href]',
    )) {
      const source =
        element.getAttribute("src") ?? element.getAttribute("href");
      assertLocalAsset(source, pathname);
    }
    for (const image of document.querySelectorAll("img[srcset]")) {
      for (const candidate of image.getAttribute("srcset").split(",")) {
        assertLocalAsset(candidate.trim().split(/\s+/, 1)[0], pathname);
      }
    }
  } finally {
    window.close();
  }
}

function assertLocalAsset(source, pathname) {
  const url = new URL(source, canonicalUrl(pathname));
  if (url.origin === siteOrigin) {
    const asset = statSync(join(root, decodeURIComponent(url.pathname)), {
      throwIfNoEntry: false,
    });
    assert.ok(
      asset?.isFile() && asset.size > 0,
      `${pathname}: missing asset ${source}`,
    );
  }
}

const recovery = new JSDOM(read("404.html"));
try {
  const { document } = recovery.window;
  assert.match(
    document.querySelector('meta[name="robots"]')?.content ?? "",
    /\bnoindex\b/,
  );
  assert.equal(
    document.querySelector("main h1")?.textContent,
    "Page not found",
  );
  for (const href of ["/", "/projects/"]) {
    assert.ok(
      document.querySelector(`main a[href="${href}"]`),
      `404 missing recovery link to ${href}`,
    );
  }
} finally {
  recovery.window.close();
}
log(
  `Verified static artifact and recovery page for ${paths.length} published routes.`,
);
