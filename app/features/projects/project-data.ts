import type {
  Project,
  PublicEntry,
  Technology,
} from "../../lib/content/contracts";

type LookupTechnology = (id: string) => Technology | undefined;

export function projectStack(metadata: Project, lookup: LookupTechnology) {
  return metadata.stack.map((id) => ({ id, name: lookup(id)?.name ?? id }));
}

export function toProjectCard(
  { metadata, pathname }: Pick<PublicEntry<Project>, "metadata" | "pathname">,
  lookup: LookupTechnology,
) {
  const { slug, title, summary, category, lifecycle, cover } = metadata;
  return {
    slug,
    title,
    summary,
    category,
    lifecycle,
    cover,
    pathname,
    stack: projectStack(metadata, lookup),
  };
}

export type ProjectCardData = ReturnType<typeof toProjectCard>;
