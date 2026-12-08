import { log } from "node:console";
import { URL } from "node:url";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { JSDOM } from "jsdom";
import { discoverContent } from "./app/lib/content/discovery.ts";
import { canonicalUrl, siteOrigin } from "./app/lib/content/site-url.ts";

const directory = "build/client";
const { paths } = discoverContent();
const titles = new Map();
const descriptions = new Map();

for (const pathname of paths) {
  const filename = join(directory, pathname, "index.html");
  const { window } = new JSDOM(readFileSync(filename, "utf8"));
  try {
    const { document } = window;
    function required(selector, attribute) {
      const elements = document.head.querySelectorAll(selector);
      const element = elements[0];
      const value = (
        attribute ? element?.getAttribute(attribute) : element?.textContent
      )?.trim();
      if (elements.length !== 1 || !value) {
        throw new Error(`${filename}: expected one nonempty ${selector}`);
      }
      return value;
    }
    const title = required("title");
    const description = required('meta[name="description"]', "content");
    const canonical = required('link[rel="canonical"]', "href");
    for (const [value, records] of [
      [title, titles],
      [description, descriptions],
    ]) {
      const key = value.toLowerCase().replace(/\s+/g, " ");
      if (records.has(key)) {
        throw new Error(
          `${filename}: duplicate metadata "${value}" from ${records.get(key)}`,
        );
      }
      records.set(key, filename);
    }
    for (const [property, expected] of [
      ["og:title", title],
      ["og:description", description],
      ["og:url", canonicalUrl(pathname)],
      ["twitter:card", "summary_large_image"],
      ["twitter:title", title],
      ["twitter:description", description],
    ]) {
      const attribute = property.startsWith("og:") ? "property" : "name";
      const value = required(`meta[${attribute}="${property}"]`, "content");
      if (value !== expected)
        throw new Error(`${filename}: incorrect ${property}`);
    }
    if (canonical !== canonicalUrl(pathname))
      throw new Error(`${filename}: incorrect canonical URL`);
    if (
      Array.from(
        document.head.querySelectorAll(
          'meta[name="robots"], meta[name="googlebot"]',
        ),
      ).some((meta) => /\b(noindex|none)\b/i.test(meta.content))
    ) {
      throw new Error(`${filename}: indexable route has a noindex directive`);
    }
    required('meta[property="og:type"]', "content");
    required('meta[property="og:site_name"]', "content");
    const imageAlt = required('meta[property="og:image:alt"]', "content");
    const image = new URL(required('meta[property="og:image"]', "content"));
    if (
      required('meta[name="twitter:image"]', "content") !== image.href ||
      required('meta[name="twitter:image:alt"]', "content") !== imageAlt ||
      image.protocol !== "https:"
    ) {
      throw new Error(`${filename}: inconsistent social image metadata`);
    }
    if (image.origin === siteOrigin) {
      const asset = join(directory, image.pathname);
      if (
        !existsSync(asset) ||
        !statSync(asset).isFile() ||
        statSync(asset).size === 0
      ) {
        throw new Error(
          `${filename}: missing built social image ${image.pathname}`,
        );
      }
    }
  } finally {
    window.close();
  }
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map(
    (path) =>
      `  <url><loc>${canonicalUrl(path).replaceAll("&", "&amp;")}</loc></url>`,
  ),
  "</urlset>",
  "",
].join("\n");

writeFileSync(join(directory, "sitemap.xml"), sitemap);
writeFileSync(
  join(directory, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${canonicalUrl("/sitemap.xml")}\n`,
);
log(`Verified rendered SEO metadata for ${paths.length} published routes.`);
