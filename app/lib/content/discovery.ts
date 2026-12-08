import {
  existsSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
} from "node:fs";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { parseDocument } from "yaml";
import { z } from "zod";
import { profile } from "../../data/profile.ts";
import { experience } from "../../data/experience.ts";
import { technologies } from "../../data/technologies.ts";
import { projectsRoute, siteRoutes, writingRoute } from "../../site-routes.ts";
import {
  articleSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  technologySchema,
  type Article,
  type ContentEntry,
  type Project,
} from "./contracts.ts";

const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

function validate<T>(schema: z.ZodType<T>, input: unknown, source: string): T {
  const result = schema.safeParse(input);
  if (!result.success) {
    const issues = result.error.issues.map(
      ({ path, message }) => `  ${path.join(".") || "(record)"}: ${message}`,
    );
    throw new Error(`${source}\n${issues.join("\n")}`);
  }
  return result.data;
}

function findMdx(directory: string): string[] {
  if (!existsSync(directory)) return [];

  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const filename = join(directory, entry.name);
      if (entry.isDirectory()) return findMdx(filename);
      return entry.isFile() && entry.name.endsWith(".mdx") ? [filename] : [];
    })
    .sort(compare);
}

function readMdx(filename: string, source: string) {
  const lines = readFileSync(filename, "utf8")
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/);
  const closing = lines.findIndex(
    (line, index) => index > 0 && /^---[ \t]*$/.test(line),
  );
  if (!/^---[ \t]*$/.test(lines[0] ?? "") || closing === -1) {
    throw new Error(
      `${source}: start the file with YAML metadata enclosed by --- lines`,
    );
  }

  const yaml = parseDocument(lines.slice(1, closing).join("\n"), {
    uniqueKeys: true,
  });
  if (yaml.errors.length) {
    throw new Error(
      `${source}: invalid YAML metadata\n${yaml.errors.map(({ message }) => message).join("\n")}`,
    );
  }

  try {
    return { input: yaml.toJS(), body: lines.slice(closing + 1).join("\n") };
  } catch (error) {
    throw new Error(`${source}: invalid YAML metadata: ${String(error)}`, {
      cause: error,
    });
  }
}

function rejectDuplicates<T>(
  entries: readonly T[],
  key: (entry: T) => string,
  source: (entry: T) => string,
  label: string,
) {
  const seen = new Map<string, string>();
  for (const entry of entries) {
    const value = key(entry);
    const previous = seen.get(value);
    if (previous !== undefined) {
      throw new Error(
        `${source(entry)}: duplicate ${label} "${value}" already declared in ${previous}`,
      );
    }
    seen.set(value, source(entry));
  }
}

function readCollection<T extends Project | Article>(
  root: string,
  sourceDirectory: string,
  urlPrefix: string,
  schema: z.ZodType<T>,
): ContentEntry<T>[] {
  const entries = findMdx(join(root, sourceDirectory)).map((filename) => {
    const source = relative(root, filename).split(sep).join("/");
    const { input, body } = readMdx(filename, source);
    const metadata = validate(schema, input, source);
    if (metadata.status === "published" && !body.trim()) {
      throw new Error(
        `${source}: published entries require a non-empty MDX body`,
      );
    }
    return {
      metadata,
      body,
      source,
      pathname: `${urlPrefix}${metadata.slug}/`,
    };
  });

  rejectDuplicates(
    entries,
    ({ metadata }) => metadata.slug,
    ({ source }) => source,
    "slug",
  );
  return entries;
}

export function locateAsset(root: string, url: string, context: string) {
  const match =
    /^\/media\/((?:[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.[a-zA-Z0-9]+)$/.exec(
      url,
    );
  if (!match)
    throw new Error(
      `${context}: invalid asset "${url}"; use /media/<filename>`,
    );
  const directory = resolve(root, "app/content/assets");
  const file = resolve(directory, match[1]);
  if (!existsSync(file) || !statSync(file).isFile()) {
    throw new Error(
      `${context}: missing asset "${url}"; expected app/content/assets/${match[1]}`,
    );
  }
  const local = relative(realpathSync(directory), realpathSync(file));
  if (local === ".." || local.startsWith(`..${sep}`) || isAbsolute(local)) {
    throw new Error(
      `${context}: asset "${url}" resolves outside app/content/assets`,
    );
  }
  return file;
}

type ProfessionalData = {
  profile: unknown;
  experience: unknown;
  technologies: unknown;
};

export function discoverContent(
  root = process.cwd(),
  data: ProfessionalData = { profile, experience, technologies },
) {
  if (existsSync(join(root, "public/media"))) {
    throw new Error(
      "public/media is reserved for published content assets; store source assets in app/content/assets",
    );
  }

  const publicProfile = validate(
    profileSchema.nullable(),
    data.profile,
    "app/data/profile.ts",
  );
  const career = validate(
    z.array(experienceSchema),
    data.experience,
    "app/data/experience.ts",
  );
  const tech = validate(
    z.array(technologySchema),
    data.technologies,
    "app/data/technologies.ts",
  );
  rejectDuplicates(
    tech,
    ({ id }) => id,
    () => "app/data/technologies.ts",
    "technology ID",
  );
  const technologyIds = new Set(tech.map(({ id }) => id));
  const assets = new Map<string, string>();

  function registerAsset(url: string, context: string, published: boolean) {
    if (!url.startsWith("/")) return;
    const file = locateAsset(root, url, context);
    if (published) assets.set(url, file);
  }

  if (publicProfile?.resumePdf)
    registerAsset(
      publicProfile.resumePdf,
      "app/data/profile.ts: resumePdf",
      true,
    );

  const projects = readCollection(
    root,
    "app/content/projects",
    projectsRoute.href,
    projectSchema,
  );
  const articles = readCollection(
    root,
    "app/content/articles",
    writingRoute.href,
    articleSchema,
  );

  for (const { metadata, source } of projects) {
    rejectDuplicates(
      metadata.stack,
      (id) => id,
      () => `${source}: stack`,
      "technology reference",
    );
    for (const [index, id] of metadata.stack.entries()) {
      if (!technologyIds.has(id)) {
        throw new Error(
          `${source}: stack.${index} references unknown technology "${id}"; add it to app/data/technologies.ts`,
        );
      }
    }
    const published = metadata.status === "published";
    if (metadata.cover)
      registerAsset(metadata.cover.src, `${source}: cover.src`, published);
    if (metadata.cover?.compactSrc)
      registerAsset(
        metadata.cover.compactSrc,
        `${source}: cover.compactSrc`,
        published,
      );
    if (metadata.socialImage)
      registerAsset(
        metadata.socialImage.src,
        `${source}: socialImage.src`,
        published,
      );
    if (metadata.architecture?.diagram)
      registerAsset(
        metadata.architecture.diagram.src,
        `${source}: architecture.diagram.src`,
        published,
      );
    for (const [index, media] of (metadata.media ?? []).entries()) {
      registerAsset(media.src, `${source}: media.${index}.src`, published);
    }
  }
  for (const { metadata, source } of articles) {
    if (metadata.socialImage)
      registerAsset(
        metadata.socialImage.src,
        `${source}: socialImage.src`,
        metadata.status === "published",
      );
  }

  const publicProjects = projects
    .filter(({ metadata }) => metadata.status === "published")
    .sort(
      (a, b) =>
        (a.metadata.featuredOrder ?? Infinity) -
          (b.metadata.featuredOrder ?? Infinity) ||
        compare(a.metadata.slug, b.metadata.slug),
    );
  const publicArticles = articles
    .filter(({ metadata }) => metadata.status === "published")
    .sort(
      (a, b) =>
        compare(b.metadata.publishedAt ?? "", a.metadata.publishedAt ?? "") ||
        compare(a.metadata.slug, b.metadata.slug),
    );

  const publishedRoutes = [
    ...siteRoutes.map(({ href, file }) => ({ pathname: href, source: file })),
    ...(publicArticles.length
      ? [{ pathname: writingRoute.href, source: writingRoute.file }]
      : []),
    ...publicProjects,
    ...publicArticles,
  ];
  rejectDuplicates(
    publishedRoutes,
    ({ pathname }) => pathname,
    ({ source }) => source,
    "public path",
  );

  return {
    profile: publicProfile,
    experience: career.sort((a, b) => compare(b.start, a.start)),
    technologies: tech.sort(
      (a, b) =>
        compare(a.group, b.group) ||
        compare(a.name, b.name) ||
        compare(a.id, b.id),
    ),
    projects: publicProjects,
    articles: publicArticles,
    paths: publishedRoutes.map(({ pathname }) => pathname),
    assets,
  };
}
