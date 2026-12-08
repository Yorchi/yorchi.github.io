import type {
  Article,
  ContentCollection,
  Experience,
  Profile,
  Project,
  PublicEntry,
  Technology,
} from "./contracts";

export type PublishedContent = {
  profile: Profile | null;
  experience: Experience[];
  technologies: Technology[];
  projects: PublicEntry<Project>[];
  articles: PublicEntry<Article>[];
};

export function createContentRepository(content: PublishedContent) {
  const byProject = new Map(
    content.projects.map((entry) => [entry.metadata.slug, entry]),
  );
  const byArticle = new Map(
    content.articles.map((entry) => [entry.metadata.slug, entry]),
  );
  const byTechnology = new Map(
    content.technologies.map((entry) => [entry.id, entry]),
  );

  return {
    getProfile: () => content.profile,
    listExperience: () => content.experience.slice(),
    listTechnologies: () => content.technologies.slice(),
    listProjects: () => content.projects.slice(),
    listArticles: () => content.articles.slice(),
    getProject: (slug: string) => byProject.get(slug),
    getArticle: (slug: string) => byArticle.get(slug),
    getEntry: (collection: ContentCollection, slug: string) =>
      collection === "projects" ? byProject.get(slug) : byArticle.get(slug),
    getTechnology: (id: string) => byTechnology.get(id),
  };
}
