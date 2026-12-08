import { index, route, type RouteConfig } from "@react-router/dev/routes";
import { discoverContent } from "./lib/content/discovery";
import {
  homeRoute,
  previewRoute,
  projectsRoute,
  siteRoutes,
  writingRoute,
} from "./site-routes";

const inventory = discoverContent();
const projectsPath = projectsRoute.href.slice(1, -1);
const writingPath = writingRoute.href.slice(1, -1);

export default [
  index(homeRoute.file),
  ...siteRoutes
    .filter(({ href }) => href !== "/")
    .map(({ href, file }) => route(href.slice(1, -1), file)),
  ...(inventory.projects.length
    ? [route(`${projectsPath}/:slug`, "routes/project.tsx")]
    : []),
  ...(inventory.articles.length
    ? [
        route(writingPath, writingRoute.file),
        route(`${writingPath}/:slug`, "routes/content-detail.tsx"),
      ]
    : []),
  ...(process.env.NODE_ENV === "development"
    ? [route(previewRoute.href.slice(1), previewRoute.file)]
    : []),
] satisfies RouteConfig;
