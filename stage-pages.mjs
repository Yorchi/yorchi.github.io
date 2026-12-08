import { cpSync, existsSync, rmSync, statSync } from "node:fs";
import { relative, resolve, sep } from "node:path";

const build = resolve("build");
const client = resolve(build, "client");
const pages = resolve(build, "pages");
if (
  !statSync(resolve(client, "index.html")).isFile() ||
  !statSync(resolve(client, "404.html")).isFile()
) {
  throw new Error(
    "Build the static homepage and recovery page before staging Pages.",
  );
}

if (relative(build, pages) !== "pages")
  throw new Error("Invalid Pages output directory.");
if (existsSync(pages)) rmSync(pages, { recursive: true });
cpSync(client, pages, {
  recursive: true,
  filter: (path) => {
    const name = relative(client, path);
    return (
      name !== "__spa-fallback.html" &&
      !name.split(sep).some((part) => part.startsWith("."))
    );
  },
});
