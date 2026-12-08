import { useLoaderData } from "react-router";
import { ArticleList } from "../features/writing/article-list";
import { toArticleSummary } from "../features/writing/article-data";
import { content } from "../lib/content/content.server";
import { pageMeta } from "../lib/content/metadata";
import { writingRoute } from "../site-routes";

const description =
  "Engineering case studies and technical articles by Jorge Andrade.";

export function loader() {
  return content.listArticles().map(toArticleSummary);
}

export function meta() {
  return pageMeta(writingRoute.label, description, writingRoute.href);
}

export default function Writing() {
  const articles = useLoaderData<typeof loader>();
  return (
    <section
      aria-labelledby="writing-title"
      className="max-w-reading space-y-8 py-section"
    >
      <header className="space-y-3">
        <h1 id="writing-title" className="text-h1">
          Writing
        </h1>
        <p className="text-lead text-ink-muted">{description}</p>
      </header>
      <ArticleList articles={articles} />
    </section>
  );
}
