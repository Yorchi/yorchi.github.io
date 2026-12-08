import { BentoGrid, BentoItem } from "../../components/ui/bento-grid";
import { ButtonLink } from "../../components/ui/button";
import { SectionHeading } from "../../components/ui/section-heading";
import { EngineeringCapabilities } from "../professional/engineering-capabilities";
import { ExperienceTimeline } from "../professional/experience-timeline";
import { ProjectCard } from "../projects/project-card";
import { ArticleList } from "../writing/article-list";
import { Link } from "../../components/ui/link";
import { projectsRoute, resumeRoute, writingRoute } from "../../site-routes";
import type { HomepageData } from "./homepage-data";

export function HomePage({ content }: { content: HomepageData }) {
  const {
    identity,
    headline,
    snapshot,
    projects,
    articles,
    expertise,
    experience,
    philosophy,
    contact,
  } = content;
  const contactHref = identity.email
    ? `mailto:${identity.email}`
    : (identity.linkedin ?? identity.github);
  const contactLabel = identity.email
    ? "Send an email"
    : identity.linkedin
      ? "Connect on LinkedIn"
      : "Find me on GitHub";

  return (
    <div className="space-y-section pb-section">
      <section aria-labelledby="home-heading" className="pt-section">
        <BentoGrid className="items-end gap-y-8">
          <BentoItem desktop={8} className="space-y-5">
            <p className="text-small font-semibold text-ink-muted">
              {identity.title}
            </p>
            <h1
              id="home-heading"
              className="max-w-[18ch] text-display text-balance"
            >
              {headline}
            </h1>
            <p className="max-w-(--lead-measure) text-lead text-ink-muted">
              {identity.introduction}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="#selected-work" size="large">
                Explore selected work
              </ButtonLink>
              <ButtonLink
                href={resumeRoute.href}
                variant="secondary"
                size="large"
              >
                View résumé
              </ButtonLink>
            </div>
          </BentoItem>
          <BentoItem
            desktop={4}
            className="border-t border-line-subtle pt-4 desktop:mb-1 desktop:border-s desktop:border-t-0 desktop:ps-6 desktop:pt-0"
          >
            <h2 className="text-small font-semibold">Professional snapshot</h2>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-caption text-ink-muted">Focus</dt>
                <dd className="text-small">{snapshot.focus}</dd>
              </div>
              <div>
                <dt className="text-caption text-ink-muted">Core stack</dt>
                <dd className="text-small">{snapshot.coreStack}</dd>
              </div>
              {identity.location && (
                <div>
                  <dt className="text-caption text-ink-muted">Location</dt>
                  <dd className="text-small">{identity.location}</dd>
                </div>
              )}
            </dl>
          </BentoItem>
        </BentoGrid>
      </section>

      <section
        id="selected-work"
        tabIndex={-1}
        aria-labelledby="selected-work-title"
        className="space-y-6 rounded-card"
      >
        <SectionHeading
          id="selected-work-title"
          title="Selected work"
          action={
            projects.length > 0 ? (
              <Link href={projectsRoute.href}>All projects</Link>
            ) : undefined
          }
        />
        {projects.length ? (
          <BentoGrid role="list" aria-label="Published projects">
            {projects.map((project, index) => {
              const single = projects.length === 1;
              const lastUnpaired =
                index >= 2 && index % 2 === 0 && index === projects.length - 1;
              const wide = single || lastUnpaired;
              return (
                <BentoItem
                  key={project.slug}
                  role="listitem"
                  tablet={
                    index === 0 ||
                    (index % 2 === 1 && index === projects.length - 1)
                      ? 6
                      : 3
                  }
                  desktop={wide ? 12 : index === 0 ? 7 : index === 1 ? 5 : 6}
                >
                  <ProjectCard project={project} wide={wide} />
                </BentoItem>
              );
            })}
          </BentoGrid>
        ) : (
          <p className="border-y border-line-subtle py-6 text-ink-muted">
            Case studies will appear here as they are published.
          </p>
        )}
      </section>

      {expertise.length > 0 && (
        <section aria-labelledby="expertise-title" className="space-y-6">
          <SectionHeading id="expertise-title" title="Engineering expertise" />
          <EngineeringCapabilities groups={expertise} />
        </section>
      )}

      {articles.length > 0 && (
        <section
          aria-labelledby="recent-writing-title"
          className="max-w-reading space-y-6"
        >
          <SectionHeading
            id="recent-writing-title"
            title="Recent writing"
            action={<Link href={writingRoute.href}>All writing</Link>}
          />
          <ArticleList articles={articles} heading="h3" />
        </section>
      )}

      {experience.length > 0 && (
        <section aria-labelledby="experience-title" className="space-y-6">
          <SectionHeading id="experience-title" title="Experience" />
          <ExperienceTimeline entries={experience} detail="summary" />
        </section>
      )}

      <section aria-labelledby="philosophy-title">
        <BentoGrid className="gap-y-6">
          <BentoItem desktop={4}>
            <SectionHeading
              id="philosophy-title"
              title="Engineering philosophy"
            />
          </BentoItem>
          <BentoItem desktop={8}>
            <ul className="divide-y divide-line-subtle border-y border-line-subtle">
              {philosophy.map(({ title, description }) => (
                <li key={title} className="space-y-2 py-4">
                  <h3 className="text-h3">{title}</h3>
                  <p className="max-w-(--lead-measure) text-ink-muted">
                    {description}
                  </p>
                </li>
              ))}
            </ul>
          </BentoItem>
        </BentoGrid>
      </section>

      <section
        id="contact"
        tabIndex={-1}
        aria-labelledby="contact-title"
        className="flex flex-col gap-6 rounded-feature border border-line-subtle bg-surface-raised p-6 tablet:flex-row tablet:items-center tablet:justify-between tablet:p-8"
      >
        <SectionHeading
          id="contact-title"
          title="Get in touch"
          description={contact}
        />
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href={contactHref} size="large">
            {contactLabel}
          </ButtonLink>
          {identity.email && identity.linkedin && (
            <Link href={identity.linkedin} variant="external">
              LinkedIn
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
