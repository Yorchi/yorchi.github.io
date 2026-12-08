import type { Technology } from "../lib/content/contracts";

export const capabilityOrder = [
  "Backend",
  "Frontend",
  "Software architecture",
  "Databases",
  "Infrastructure",
  "AI engineering",
] as const;

type Capability = (typeof capabilityOrder)[number];

export const technologies = [
  { id: "ruby-on-rails", name: "Ruby on Rails", group: "Backend" },
  { id: "php", name: "PHP", group: "Backend" },
  { id: "laravel", name: "Laravel", group: "Backend" },
  { id: "symfony", name: "Symfony", group: "Backend" },
  { id: "node-js", name: "Node.js", group: "Backend" },
  { id: "nestjs", name: "NestJS", group: "Backend" },
  { id: "java", name: "Java", group: "Backend" },
  { id: "javascript", name: "JavaScript", group: "Frontend" },
  { id: "typescript", name: "TypeScript", group: "Frontend" },
  { id: "react", name: "React", group: "Frontend" },
  { id: "react-native", name: "React Native", group: "Frontend" },
  { id: "angular", name: "Angular", group: "Frontend" },
  { id: "next-js", name: "Next.js", group: "Frontend" },
  { id: "inertia-js", name: "Inertia.js", group: "Frontend" },
  { id: "tailwind-css", name: "Tailwind CSS", group: "Frontend" },
  {
    id: "system-design",
    name: "System design",
    group: "Software architecture",
  },
  { id: "rest-apis", name: "REST APIs", group: "Software architecture" },
  { id: "graphql", name: "GraphQL", group: "Software architecture" },
  {
    id: "background-jobs",
    name: "Background jobs and messaging",
    group: "Software architecture",
  },
  {
    id: "automated-testing",
    name: "Automated testing",
    group: "Software architecture",
  },
  { id: "postgresql", name: "PostgreSQL", group: "Databases" },
  { id: "mysql", name: "MySQL", group: "Databases" },
  { id: "mongodb", name: "MongoDB", group: "Databases" },
  { id: "firebase", name: "Firebase", group: "Databases" },
  { id: "redis", name: "Redis", group: "Databases" },
  { id: "query-optimization", name: "Query optimization", group: "Databases" },
  { id: "aws", name: "AWS", group: "Infrastructure" },
  { id: "google-cloud", name: "Google Cloud", group: "Infrastructure" },
  { id: "docker", name: "Docker", group: "Infrastructure" },
  { id: "ci-cd", name: "CI/CD", group: "Infrastructure" },
  { id: "github-actions", name: "GitHub Actions", group: "Infrastructure" },
  { id: "circleci", name: "CircleCI", group: "Infrastructure" },
  {
    id: "bitbucket-pipelines",
    name: "Bitbucket Pipelines",
    group: "Infrastructure",
  },
  { id: "heroku", name: "Heroku", group: "Infrastructure" },
  { id: "ai-agents", name: "AI agents", group: "AI engineering" },
  { id: "mcp-integrations", name: "MCP integrations", group: "AI engineering" },
] satisfies readonly (Technology & { group: Capability })[];
