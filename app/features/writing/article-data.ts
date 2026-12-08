import type { Article, PublicEntry } from "../../lib/content/contracts";

export function toArticleSummary({
  metadata,
  pathname,
  readingMinutes,
}: PublicEntry<Article>) {
  return {
    title: metadata.title,
    summary: metadata.summary,
    pathname,
    publishedAt: metadata.publishedAt,
    updatedAt: metadata.updatedAt,
    tags: [...new Set(metadata.tags)],
    readingMinutes,
  };
}

export type ArticleSummary = ReturnType<typeof toArticleSummary>;
