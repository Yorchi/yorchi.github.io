import { access, readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, relative, resolve, sep } from "node:path";
import { env } from "node:process";
import { URL } from "node:url";

const root = resolve(env.PORTFOLIO_STATIC_DIR ?? "build/client");
await access(resolve(root, "index.html"));
const notFound = await readFile(resolve(root, "404.html"));
const contentTypes = {
  ".css": "text/css",
  ".data": "text/plain",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1");
    const file = resolve(root, "." + decodeURIComponent(url.pathname));
    const relativePath = relative(root, file);
    if (
      relativePath === ".." ||
      relativePath.startsWith(".." + sep) ||
      relativePath === "__spa-fallback.html"
    ) {
      throw new Error("Path is outside the published static routes");
    }
    const info = await stat(file);
    const target = info.isDirectory() ? resolve(file, "index.html") : file;
    const body = await readFile(target);
    response.writeHead(200, {
      "Content-Type":
        contentTypes[extname(target)] ?? "application/octet-stream",
    });
    response.end(body);
  } catch {
    response
      .writeHead(404, { "Content-Type": contentTypes[".html"] })
      .end(notFound);
  }
}).listen(41739, "127.0.0.1");
