import { useLoaderData } from "react-router";
import { ButtonLink } from "../components/ui/button";
import { SectionHeading } from "../components/ui/section-heading";
import { professional } from "../data/professional";
import { EngineeringCapabilities } from "../features/professional/engineering-capabilities";
import { ExperienceTimeline } from "../features/professional/experience-timeline";
import { getProfessionalData } from "../features/professional/professional-data";
import { content } from "../lib/content/content.server";
import { pageMeta } from "../lib/content/metadata";
import { aboutRoute, resumeRoute } from "../site-routes";

export function loader() {
  return getProfessionalData(content);
}

export function meta() {
  return pageMeta(
    "About",
    "Jorge Andrade’s engineering background, career experience, and approach to building software.",
    aboutRoute.href,
  );
}

export default function About() {
  const { identity, experience, capabilities } = useLoaderData<typeof loader>();

  return (
    <div className="space-y-section py-section">
      <header className="max-w-reading space-y-4">
        <p className="text-small font-semibold text-ink-muted">
          {identity.title}
        </p>
        <h1 className="text-h1">About {identity.name}</h1>
        <p className="text-lead text-ink-muted">{professional.background}</p>
      </header>
      {experience.length > 0 && (
        <section aria-labelledby="about-experience" className="space-y-6">
          <SectionHeading id="about-experience" title="Experience" />
          <ExperienceTimeline entries={experience} />
        </section>
      )}
      {capabilities.length > 0 && (
        <section aria-labelledby="about-capabilities" className="space-y-6">
          <SectionHeading
            id="about-capabilities"
            title="Engineering expertise"
          />
          <EngineeringCapabilities groups={capabilities} />
        </section>
      )}
      <section
        aria-labelledby="about-approach"
        className="grid gap-6 desktop:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
      >
        <SectionHeading id="about-approach" title="Engineering philosophy" />
        <ul className="divide-y divide-line-subtle border-y border-line-subtle">
          {professional.philosophy.map(({ title, description }) => (
            <li key={title} className="space-y-2 py-4">
              <h3 className="text-h3">{title}</h3>
              <p className="max-w-(--lead-measure) text-ink-muted">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <ButtonLink href={resumeRoute.href} size="large">
        View résumé
      </ButtonLink>
    </div>
  );
}
