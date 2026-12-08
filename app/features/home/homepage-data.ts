import { homepage } from "../../data/homepage";
import { professional } from "../../data/professional";
import { getPublicIdentity } from "../professional/professional-data";
import { groupTechnologies } from "../professional/group-technologies";
import { toProjectCard } from "../projects/project-data";
import { toArticleSummary } from "../writing/article-data";
import type { createContentRepository } from "../../lib/content/retrieval";

export function getHomepageData(
  repository: ReturnType<typeof createContentRepository>,
) {
  const projects = repository
    .listProjects()
    .map((entry) => toProjectCard(entry, repository.getTechnology));
  const featuredIndex = projects.findIndex(
    ({ slug }) => slug === "alphora-signals",
  );
  if (featuredIndex > 0) {
    const [featured] = projects.splice(featuredIndex, 1);
    projects.unshift(featured);
  }

  return {
    identity: getPublicIdentity(repository.getProfile()),
    headline: homepage.headline,
    snapshot: { focus: homepage.focus, coreStack: homepage.coreStack },
    projects,
    articles: repository.listArticles().slice(0, 3).map(toArticleSummary),
    expertise: groupTechnologies(repository.listTechnologies()),
    experience: repository
      .listExperience()
      .slice(0, 2)
      .map((entry) => ({
        employer: entry.employer,
        role: entry.role,
        start: entry.start,
        end: entry.end,
        responsibilities: entry.responsibilities.slice(0, 1),
      })),
    philosophy: professional.philosophy,
    contact: professional.contact,
  };
}

export type HomepageData = ReturnType<typeof getHomepageData>;
