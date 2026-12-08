import { Badge } from "../../components/ui/badge";
import { Link } from "../../components/ui/link";
import type { ArticleSummary } from "./article-data";

const publicationDate = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function ArticleMetadata({
  publishedAt,
  updatedAt,
  readingMinutes,
  tags,
}: Pick<
  ArticleSummary,
  "publishedAt" | "updatedAt" | "readingMinutes" | "tags"
>) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-small text-ink-muted">
        {publishedAt && (
          <span>
            Published{" "}
            <time dateTime={publishedAt}>
              {publicationDate.format(new Date(publishedAt))}
            </time>
          </span>
        )}
        {updatedAt && updatedAt !== publishedAt && (
          <span>
            Updated{" "}
            <time dateTime={updatedAt}>
              {publicationDate.format(new Date(updatedAt))}
            </time>
          </span>
        )}
        {readingMinutes !== undefined && <span>{readingMinutes} min read</span>}
      </div>
      {tags.length > 0 && (
        <ul aria-label="Article tags" className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ArticleList({
  articles,
  heading: Heading = "h2",
}: {
  articles: ArticleSummary[];
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="divide-y divide-line-subtle border-y border-line-subtle">
      {articles.map((article) => (
        <li key={article.pathname} className="space-y-3 py-5">
          <Heading className="text-h3">
            <Link href={article.pathname}>{article.title}</Link>
          </Heading>
          <p className="text-ink-muted">{article.summary}</p>
          <ArticleMetadata {...article} />
        </li>
      ))}
    </ul>
  );
}
