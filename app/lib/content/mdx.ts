import { evaluate } from "@mdx-js/mdx";
import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as runtime from "react/jsx-runtime";
import type { ContentHeading } from "./contracts.ts";

type Position = { start?: { line?: number } };
type Attribute = { type: string; name?: string; value?: unknown };
type Node = {
  type: string;
  name?: string | null;
  url?: string;
  identifier?: string;
  position?: Position;
  attributes?: Attribute[];
  children?: Node[];
  depth?: number;
  value?: string;
  alt?: string;
  data?: { hProperties?: Record<string, unknown> };
};

const elements = new Set([
  "a",
  "abbr",
  "aside",
  "br",
  "code",
  "dd",
  "details",
  "div",
  "dl",
  "dt",
  "figcaption",
  "figure",
  "img",
  "kbd",
  "mark",
  "p",
  "small",
  "span",
  "sub",
  "summary",
  "sup",
  "time",
]);

function CodeBlock(props: ComponentProps<"pre">) {
  return createElement("pre", {
    ...props,
    tabIndex: 0,
    role: "region",
    "aria-label": "Code block",
  });
}

export async function renderMdx(
  entry: { source: string; body: string },
  onAsset: (url: string, context: string) => void,
) {
  const headings: ContentHeading[] = [];
  const usedIds = new Set<string>();
  let wordCount = 0;

  function headingText(node: Node): string {
    return (
      node.value ?? node.alt ?? node.children?.map(headingText).join("") ?? ""
    );
  }

  function inspect() {
    return (tree: Node) => {
      const imageReferences = new Set<string>();
      function walk(node: Node, visit: (node: Node) => void) {
        visit(node);
        node.children?.forEach((child) => walk(child, visit));
      }
      walk(tree, (node) => {
        for (const attribute of node.attributes ?? []) {
          if (attribute.name === "id" && typeof attribute.value === "string") {
            usedIds.add(attribute.value);
          }
        }
        if (node.type === "imageReference" && node.identifier) {
          imageReferences.add(node.identifier);
        }
      });

      walk(tree, (node) => {
        if (node.type === "text" || node.type === "inlineCode") {
          wordCount +=
            node.value?.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)
              ?.length ?? 0;
        }
        const context = `${entry.source}: MDX body line ${node.position?.start?.line ?? 1}`;
        if (node.type === "heading" && node.depth !== undefined) {
          node.depth = Math.max(2, node.depth);
          const label = headingText(node).trim();
          if (!label) throw new Error(`${context}: headings need visible text`);
          const slug = label
            .normalize("NFKD")
            .toLowerCase()
            .replace(/\p{M}/gu, "")
            .replace(/[^\p{L}\p{N}]+/gu, "-")
            .replace(/^-+|-+$/g, "");
          const base = `section-${slug || "heading"}`;
          let id = base;
          for (let suffix = 2; usedIds.has(id); suffix += 1)
            id = `${base}-${suffix}`;
          usedIds.add(id);
          node.data = {
            ...node.data,
            hProperties: { ...node.data?.hProperties, id, tabIndex: -1 },
          };
          if (node.depth === 2 || node.depth === 3)
            headings.push({ id, label, level: node.depth });
        }
        function checkUrl(url: string, image: boolean) {
          if (/^https:\/\//i.test(url)) return;
          const pathname = url.split(/[?#]/, 1)[0];
          if (pathname.startsWith("/media/")) {
            onAsset(pathname, context);
            return;
          }
          if (
            !image &&
            (/^#[^\s]*$/.test(url) ||
              /^mailto:[^\s]+$/i.test(url) ||
              (/^\/(?!\/)[^\s\\]*$/.test(url) && !/\.[^/]+$/.test(pathname)))
          )
            return;
          throw new Error(
            `${context}: invalid ${image ? "image" : "link"} URL "${url}"; use /media/ for local files, a root-relative page link, or an HTTPS URL`,
          );
        }

        if (
          node.type === "mdxjsEsm" ||
          node.type === "mdxFlowExpression" ||
          node.type === "mdxTextExpression"
        ) {
          throw new Error(
            `${context}: use Markdown or static JSX; imports, exports and JavaScript expressions are not supported`,
          );
        }
        if (node.url !== undefined) {
          checkUrl(
            node.url,
            node.type === "image" ||
              (node.type === "definition" &&
                imageReferences.has(node.identifier ?? "")),
          );
        }
        if (
          node.type === "mdxJsxFlowElement" ||
          node.type === "mdxJsxTextElement"
        ) {
          if (!node.name || !elements.has(node.name)) {
            throw new Error(
              `${context}: unsupported JSX element "<${node.name ?? ""}>"; use Markdown or an approved static HTML element`,
            );
          }
          for (const { type, name, value } of node.attributes ?? []) {
            if (
              type !== "mdxJsxAttribute" ||
              !name ||
              (value != null && typeof value !== "string") ||
              /^(on|style$|dangerouslysetinnerhtml$|srcset$)/i.test(name)
            ) {
              throw new Error(
                `${context}: unsupported JSX attribute "${name ?? "spread"}"; use static attributes`,
              );
            }
            if (name === "src" || name === "href") {
              if (typeof value !== "string")
                throw new Error(`${context}: ${name} requires a URL`);
              checkUrl(value, name === "src");
            }
          }
          if (
            node.name === "img" &&
            (!node.attributes?.some(
              ({ name, value }) => name === "alt" && typeof value === "string",
            ) ||
              !node.attributes?.some(({ name }) => name === "src"))
          ) {
            throw new Error(
              `${context}: an image needs both src and alt attributes`,
            );
          }
        }
      });
    };
  }

  try {
    const module = await evaluate(
      { value: entry.body, path: entry.source },
      {
        ...runtime,
        remarkPlugins: [inspect],
      },
    );
    return {
      html: renderToStaticMarkup(
        createElement(module.default, { components: { pre: CodeBlock } }),
      ),
      headings,
      readingMinutes: Math.max(1, Math.ceil(wordCount / 220)),
    };
  } catch (error) {
    throw new Error(`${entry.source}: could not render MDX: ${String(error)}`, {
      cause: error,
    });
  }
}
