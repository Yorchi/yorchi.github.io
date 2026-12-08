import { LongFormBody, TableOfContents } from "../../components/long-form";
import { Badge } from "../../components/ui/badge";
import { BentoGrid, BentoItem } from "../../components/ui/bento-grid";
import { Link } from "../../components/ui/link";
import type {
  ContentHeading,
  Project,
  PublicEntry,
} from "../../lib/content/contracts";
import { homeRoute, projectsRoute } from "../../site-routes";
import type { projectStack } from "./project-data";

type Media = NonNullable<Project["cover"]>;

const sectionNames = {
  screenshots: "Screenshots",
  architecture: "Architecture",
  decisions: "Technical decisions",
  outcomes: "Outcomes",
  links: "Project links",
};

function StudyHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 className="scroll-mt-6 text-h2" id={id} tabIndex={-1}>
      {children}
    </h2>
  );
}

function CaseImage({
  media,
  cover = false,
}: {
  media: Media;
  cover?: boolean;
}) {
  const caption = [media.caption, media.credit && `Credit: ${media.credit}`]
    .filter(Boolean)
    .join(" · ");
  return (
    <figure className="min-w-0 space-y-2">
      <div className="overflow-hidden rounded-card border border-line-subtle bg-surface-raised">
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          srcSet={
            cover && media.compactSrc
              ? `${media.compactSrc} 768w, ${media.src} ${media.width}w`
              : undefined
          }
          sizes={cover ? "(min-width: 1440px) 1280px, 100vw" : undefined}
          fetchPriority={cover ? "high" : undefined}
          loading={cover ? "eager" : "lazy"}
          decoding="async"
          className={`mx-auto block h-auto max-w-full object-contain ${cover ? "aspect-[16/10] max-h-[30rem] w-full" : "max-h-[32rem]"}`}
        />
      </div>
      {caption && (
        <figcaption className="text-small text-ink-muted">{caption}</figcaption>
      )}
      {media.description && (
        <p className="text-small text-ink-muted">{media.description}</p>
      )}
    </figure>
  );
}

const number = new Intl.NumberFormat("en", { maximumSignificantDigits: 15 });

function amount(value: number, unit: string) {
  return `${number.format(value)}${unit === "%" ? "" : " "}${unit}`;
}

export function CaseStudy({
  entry,
  stack,
}: {
  entry: PublicEntry<Project>;
  stack: ReturnType<typeof projectStack>;
}) {
  const { metadata, html } = entry;
  const { architecture, cover, decisions, lifecycle, outcomes, repository } =
    metadata;
  const seenMedia = new Set(cover ? [cover.src] : []);
  const screenshots: Media[] = [];
  for (const image of metadata.media ?? []) {
    if (!seenMedia.has(image.src)) {
      seenMedia.add(image.src);
      screenshots.push(image);
    }
  }
  const publicRepository =
    repository?.visibility === "public" ? repository.url : undefined;
  const links = (metadata.links ?? []).filter(
    ({ url }) => url !== publicRepository,
  );
  const hasLinks = Boolean(publicRepository || links.length);
  const optionalSections = {
    screenshots: screenshots.length > 0,
    architecture: Boolean(architecture),
    decisions: Boolean(decisions?.length),
    outcomes: Boolean(outcomes?.length),
    links: hasLinks,
  };
  const headings: ContentHeading[] = [
    ...(entry.headings ?? []),
    ...Object.entries(sectionNames).flatMap(([id, label]) =>
      optionalSections[id as keyof typeof optionalSections]
        ? [{ id: `case-${id}`, label, level: 2 as const }]
        : [],
    ),
  ];

  return (
    <article className="space-y-8 py-section desktop:space-y-12">
      <nav aria-label="Breadcrumb" className="text-small">
        <ol className="flex flex-wrap items-center gap-2 text-ink-muted">
          <li>
            <Link href={homeRoute.href}>Home</Link>
          </li>
          <li>
            <span aria-hidden="true">/ </span>
            <Link href={projectsRoute.href}>Projects</Link>
          </li>
          <li aria-current="page" className="min-w-0 wrap-anywhere">
            <span aria-hidden="true">/ </span>
            {metadata.title}
          </li>
        </ol>
      </nav>
      <header className="max-w-reading space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="category">{metadata.category}</Badge>
          {lifecycle && <Badge variant="lifecycle">{lifecycle}</Badge>}
        </div>
        <h1 className="text-h1 wrap-anywhere">{metadata.title}</h1>
        <p className="max-w-(--lead-measure) text-lead text-ink-muted">
          {metadata.summary}
        </p>
        <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
          {stack.map(({ id, name }) => (
            <li key={id}>
              <Badge>{name}</Badge>
            </li>
          ))}
        </ul>
        {repository?.visibility === "private" && (
          <p className="text-small text-ink-muted">Source code is private.</p>
        )}
      </header>
      {cover && <CaseImage media={cover} cover />}
      <BentoGrid className="items-start gap-y-8">
        {headings.length > 0 && (
          <BentoItem desktop={3}>
            <TableOfContents headings={headings} label="Case study contents" />
          </BentoItem>
        )}
        <BentoItem
          desktop={headings.length > 0 ? 9 : 12}
          className="max-w-reading space-y-10"
        >
          <LongFormBody html={html} />
          {screenshots.length > 0 && (
            <section aria-labelledby="case-screenshots" className="space-y-4">
              <StudyHeading id="case-screenshots">Screenshots</StudyHeading>
              <div
                className={`grid gap-5 ${screenshots.length > 1 ? "tablet:grid-cols-2" : ""}`}
              >
                {screenshots.map((media) => (
                  <CaseImage key={media.src} media={media} />
                ))}
              </div>
            </section>
          )}
          {architecture && (
            <section aria-labelledby="case-architecture" className="space-y-4">
              <StudyHeading id="case-architecture">Architecture</StudyHeading>
              {architecture.diagram && (
                <CaseImage media={architecture.diagram} />
              )}
              <p className="whitespace-pre-line text-ink-muted">
                {architecture.explanation}
              </p>
            </section>
          )}
          {decisions && decisions.length > 0 && (
            <section aria-labelledby="case-decisions" className="space-y-4">
              <StudyHeading id="case-decisions">
                Technical decisions
              </StudyHeading>
              <ul className="divide-y divide-line-subtle border-y border-line-subtle">
                {decisions.map(
                  ({ title, decision, rationale, tradeoffs }, index) => (
                    <li key={index} className="space-y-2 py-4">
                      <h3 className="text-h3">{title}</h3>
                      <p>{decision}</p>
                      <p className="text-ink-muted">{rationale}</p>
                      {tradeoffs && (
                        <p className="text-ink-muted">
                          <strong className="font-semibold text-ink">
                            Trade-offs
                          </strong>{" "}
                          {tradeoffs}
                        </p>
                      )}
                    </li>
                  ),
                )}
              </ul>
            </section>
          )}
          {outcomes && outcomes.length > 0 && (
            <section aria-labelledby="case-outcomes" className="space-y-4">
              <StudyHeading id="case-outcomes">Outcomes</StudyHeading>
              <ul className="list-disc space-y-4 ps-6">
                {outcomes.map(({ summary, metric }, index) => (
                  <li key={index}>
                    <p>{summary}</p>
                    {metric && (
                      <dl className="mt-2 space-y-1 text-small text-ink-muted">
                        <div>
                          <dt className="inline font-medium">
                            Measured result{" "}
                          </dt>
                          <dd className="inline">
                            {amount(metric.value, metric.unit)}
                          </dd>
                        </div>
                        {metric.baseline !== undefined && (
                          <div>
                            <dt className="inline font-medium">Baseline </dt>
                            <dd className="inline">
                              {amount(metric.baseline, metric.unit)}
                            </dd>
                          </div>
                        )}
                        <div>
                          <dt className="inline font-medium">Timeframe </dt>
                          <dd className="inline">{metric.timeframe}</dd>
                        </div>
                      </dl>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {hasLinks && (
            <section aria-labelledby="case-links" className="space-y-4">
              <StudyHeading id="case-links">Project links</StudyHeading>
              <ul className="space-y-2">
                {publicRepository && (
                  <li>
                    <Link href={publicRepository} variant="external">
                      Source repository
                    </Link>
                  </li>
                )}
                {links.map(({ label, url }, index) => (
                  <li key={index}>
                    <Link href={url} variant="external">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </BentoItem>
      </BentoGrid>
    </article>
  );
}
