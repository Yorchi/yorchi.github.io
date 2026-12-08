import { useLoaderData } from "react-router";
import { BentoGrid, BentoItem } from "../components/ui/bento-grid";
import { ProjectCard } from "../features/projects/project-card";
import { toProjectCard } from "../features/projects/project-data";
import { content } from "../lib/content/content.server";
import { pageMeta } from "../lib/content/metadata";
import { projectsRoute } from "../site-routes";

export function loader() {
  return content
    .listProjects()
    .map((entry) => toProjectCard(entry, content.getTechnology));
}

export function meta() {
  return pageMeta(
    "Projects",
    "Published engineering case studies by Jorge Andrade.",
    projectsRoute.href,
  );
}

export default function Projects() {
  const projects = useLoaderData<typeof loader>();
  return (
    <section className="space-y-8 py-section">
      <header className="max-w-reading space-y-3">
        <h1 className="text-h1">Projects</h1>
        <p className="max-w-(--lead-measure) text-lead text-ink-muted">
          Published case studies on software design, implementation, and the
          decisions behind the work.
        </p>
      </header>
      {projects.length ? (
        <BentoGrid role="list" aria-label="Published projects">
          {projects.map((project) => (
            <BentoItem
              key={project.slug}
              role="listitem"
              tablet={3}
              desktop={6}
            >
              <ProjectCard project={project} heading="h2" />
            </BentoItem>
          ))}
        </BentoGrid>
      ) : (
        <p className="border-y border-line-subtle py-6 text-ink-muted">
          Case studies will appear here as they are published.
        </p>
      )}
    </section>
  );
}
