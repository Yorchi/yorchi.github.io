import { Badge } from "../../components/ui/badge";
import { Card } from "../../components/ui/card";
import { Link } from "../../components/ui/link";
import type { ProjectCardData } from "./project-data";

export function ProjectCard({
  project,
  wide = false,
  heading: Heading = "h3",
}: {
  project: ProjectCardData;
  wide?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <Card
      className={`card-transition relative h-full hover:border-line-control hover:bg-surface-hover focus-within:border-line-control ${wide && project.cover ? "desktop:grid desktop:grid-cols-2 desktop:items-center desktop:gap-8" : ""}`}
    >
      {project.cover && (
        <div
          className={`aspect-[16/10] overflow-hidden rounded-card border border-line-subtle bg-surface-raised ${wide ? "mb-5 desktop:mb-0" : "mb-5"}`}
        >
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            srcSet={
              project.cover.compactSrc
                ? `${project.cover.compactSrc} 768w, ${project.cover.src} ${project.cover.width}w`
                : undefined
            }
            sizes="(min-width: 1000px) 50vw, (min-width: 640px) 75vw, 100vw"
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        </div>
      )}
      <div className="min-w-0 space-y-3">
        <Heading className="text-h3">
          <Link
            href={project.pathname}
            className="text-ink after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="text-ink-muted">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="category">{project.category}</Badge>
          {project.lifecycle && (
            <Badge variant="lifecycle">{project.lifecycle}</Badge>
          )}
        </div>
        <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
          {project.stack.map(({ id, name }) => (
            <li key={id}>
              <Badge>{name}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
