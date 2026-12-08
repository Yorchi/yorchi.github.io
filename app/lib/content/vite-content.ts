import { readFileSync } from "node:fs";
import { extname } from "node:path";
import type { Plugin } from "vite";
import { discoverContent, locateAsset } from "./discovery.ts";
import { renderMdx } from "./mdx.ts";
import type { ContentEntry, PublicEntry } from "./contracts";
import type { PublishedContent } from "./retrieval";

const moduleId = "virtual:yorchi-content";
const resolvedId = `\0${moduleId}`;

const mimeTypes: Record<string, string> = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

export function portfolioContent(root = process.cwd()): Plugin {
  let snapshot: ReturnType<typeof compileContent> | undefined;

  async function compileContent() {
    const { projects, articles, assets, profile, experience, technologies } =
      discoverContent(root);
    async function render<T>(entry: ContentEntry<T>): Promise<PublicEntry<T>> {
      const body = await renderMdx(entry, (url, context) => {
        assets.set(url, locateAsset(root, url, context));
      });
      return { metadata: entry.metadata, pathname: entry.pathname, ...body };
    }
    const publishedContent: PublishedContent = {
      profile,
      experience,
      technologies,
      projects: await Promise.all(projects.map(render)),
      articles: await Promise.all(articles.map(render)),
    };
    return { publishedContent, assets };
  }

  function getSnapshot() {
    return (snapshot ??= compileContent());
  }

  return {
    name: "yorchi-content",
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    async load(id) {
      if (id !== resolvedId) return;
      const { publishedContent } = await getSnapshot();
      return `export const publishedContent = ${JSON.stringify(publishedContent)};`;
    },
    async generateBundle() {
      if (this.environment.config.consumer !== "client") return;
      const { assets } = await getSnapshot();
      for (const [url, filename] of Array.from(assets).sort(([a], [b]) =>
        a < b ? -1 : a > b ? 1 : 0,
      )) {
        this.emitFile({
          type: "asset",
          fileName: url.slice(1),
          source: readFileSync(filename),
        });
      }
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const url = request.url?.split("?", 1)[0];
        if (!url?.startsWith("/media/")) return next();
        void getSnapshot()
          .then(({ assets }) => {
            const filename = assets.get(url);
            if (!filename) return next();
            response.setHeader(
              "Content-Type",
              mimeTypes[extname(filename).toLowerCase()] ??
                "application/octet-stream",
            );
            response.end(readFileSync(filename));
          })
          .catch(next);
      });
    },
  };
}
