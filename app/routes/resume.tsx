import { useLoaderData } from "react-router";
import { useHydrated } from "../components/layout/use-hydrated";
import { Button, ButtonLink } from "../components/ui/button";
import { Link } from "../components/ui/link";
import { ExperienceTimeline } from "../features/professional/experience-timeline";
import {
  getContactChannels,
  getProfessionalData,
} from "../features/professional/professional-data";
import { content } from "../lib/content/content.server";
import { pageMeta } from "../lib/content/metadata";
import { resumeRoute } from "../site-routes";
import "../styles/resume.css";

export function loader() {
  return getProfessionalData(content);
}

export function meta() {
  return pageMeta(
    "Résumé",
    "Jorge Andrade’s professional résumé, work history, and technical capabilities.",
    resumeRoute.href,
  );
}

export default function Resume() {
  const { identity, experience, capabilities } = useLoaderData<typeof loader>();
  const hydrated = useHydrated();
  const channels = getContactChannels(identity);

  return (
    <article className="resume-document max-w-reading space-y-10 py-section">
      <header className="resume-header space-y-3">
        <h1 className="text-h1">{identity.name}</h1>
        <p className="text-lead font-medium">{identity.title}</p>
        {identity.location && (
          <p className="text-small text-ink-muted">{identity.location}</p>
        )}
        <ul
          aria-label="Professional contact"
          className="resume-contact flex flex-wrap gap-x-4 gap-y-2 text-small"
        >
          {channels.map(({ label, href, display }) => (
            <li key={label} className="min-w-0">
              <Link href={href}>{display}</Link>
            </li>
          ))}
        </ul>
        <div
          hidden={!hydrated && !identity.resumePdf}
          className="resume-actions flex flex-wrap items-center gap-3 pt-2"
        >
          <span hidden={!hydrated}>
            <Button variant="secondary" onClick={() => window.print()}>
              Print résumé
            </Button>
          </span>
          {identity.resumePdf && (
            <ButtonLink href={identity.resumePdf} download>
              Download résumé (PDF)
            </ButtonLink>
          )}
        </div>
      </header>

      <section
        aria-labelledby="resume-summary"
        className="resume-section space-y-3"
      >
        <h2 id="resume-summary" className="text-h2">
          Summary
        </h2>
        <p className="text-ink-muted">{identity.introduction}</p>
      </section>

      {experience.length > 0 && (
        <section
          aria-labelledby="resume-experience"
          className="resume-section space-y-4"
        >
          <h2 id="resume-experience" className="text-h2">
            Experience
          </h2>
          <ExperienceTimeline entries={experience} />
        </section>
      )}

      {capabilities.length > 0 && (
        <section
          aria-labelledby="resume-skills"
          className="resume-section space-y-4"
        >
          <h2 id="resume-skills" className="text-h2">
            Technical skills
          </h2>
          <dl className="resume-skills space-y-3">
            {capabilities.map(({ group, items }) => (
              <div
                className="grid gap-1 tablet:grid-cols-[11rem_minmax(0,1fr)] tablet:gap-4"
                key={group}
              >
                <dt className="font-medium">{group}</dt>
                <dd className="text-ink-muted">
                  {items.map(({ name }) => name).join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </article>
  );
}
