import {
  data,
  useLoaderData,
  type LoaderFunctionArgs,
  type MetaFunction,
} from "react-router";
import { BentoGrid, BentoItem } from "../components/ui/bento-grid";
import { Link } from "../components/ui/link";
import { LongFormBody, TableOfContents } from "../components/long-form";
import { ArticleMetadata } from "../features/writing/article-list";
import { toArticleSummary } from "../features/writing/article-data";
import { content } from "../lib/content/content.server";
import { contentMeta } from "../lib/content/metadata";
import { writingRoute } from "../site-routes";

export function loader({ params }: LoaderFunctionArgs) {
  const entry = params.slug && content.getArticle(params.slug);
  if (!entry) throw data("Article not found", { status: 404 });
  return entry;
}

export const meta: MetaFunction<typeof loader> = ({ loaderData }) => {
  if (!loaderData) return [{ title: "Article not found" }];
  const { publishedAt, updatedAt, tags } = loaderData.metadata;
  return [
    ...contentMeta(loaderData),
    ...(publishedAt
      ? [{ property: "article:published_time", content: publishedAt }]
      : []),
    ...(updatedAt
      ? [{ property: "article:modified_time", content: updatedAt }]
      : []),
    ...[...new Set(tags)].map((tag) => ({
      property: "article:tag",
      content: tag,
    })),
  ];
};

export default function ContentDetail() {
  const entry = useLoaderData<typeof loader>();
  const article = toArticleSummary(entry);
  const headings = entry.headings ?? [];
  return (
    <article className="space-y-8 py-section desktop:space-y-12">
      <nav aria-label="Breadcrumb" className="text-small">
        <ol className="flex flex-wrap gap-x-2 text-ink-muted">
          <li>
            <Link href={writingRoute.href}>Writing</Link>
          </li>
          <li aria-current="page" className="wrap-anywhere">
            <span aria-hidden="true">/ </span>
            {article.title}
          </li>
        </ol>
      </nav>
      <header className="max-w-reading space-y-4">
        <h1 className="text-h1 wrap-anywhere">{article.title}</h1>
        <p className="max-w-(--lead-measure) text-lead text-ink-muted">
          {article.summary}
        </p>
        <ArticleMetadata {...article} />
      </header>
      <BentoGrid className="items-start gap-y-8">
        {headings.length > 0 && (
          <BentoItem desktop={3}>
            <TableOfContents headings={headings} label="Article contents" />
          </BentoItem>
        )}
        <BentoItem
          desktop={headings.length > 0 ? 9 : 12}
          className="min-w-0 max-w-reading"
        >
          <LongFormBody html={entry.html} />
        </BentoItem>
      </BentoGrid>
    </article>
  );
}
