import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useRouteError,
} from "react-router";
import { SiteShell } from "./components/layout/site-shell";
import { themeBootstrap } from "./components/layout/theme";
import { content } from "./lib/content/content.server";
import { Link } from "./components/ui/link";
import { homeRoute, projectsRoute } from "./site-routes";
import stylesheet from "./styles/globals.css?url";
import geist from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";

export function links() {
  return [
    { rel: "icon", href: "/favicon.png", type: "image/png" },
    {
      rel: "preload",
      href: geist,
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
    },
    { rel: "stylesheet", href: stylesheet },
  ];
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <Meta />
        <Links />
      </head>
      <body className="theme-transition">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function loader() {
  return { hasWriting: content.listArticles().length > 0 };
}

export default function App() {
  const { hasWriting } = useLoaderData<typeof loader>();
  return (
    <SiteShell hasWriting={hasWriting}>
      <Outlet />
    </SiteShell>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const title = notFound ? "Page not found" : "Page unavailable";

  return (
    <SiteShell>
      <title>{`${title} | Jorge Andrade`}</title>
      <meta name="robots" content="noindex" />
      <section className="max-w-reading space-y-4 py-section">
        <h1 className="text-h1">{title}</h1>
        <p className="text-lead text-ink-muted">
          {notFound
            ? "This page may have moved or may not be published."
            : "Try again, or return to one of the pages below."}
        </p>
        <nav aria-label="Recovery">
          <ul className="flex flex-wrap gap-4">
            <li>
              <Link href={homeRoute.href} variant="navigation">
                Home
              </Link>
            </li>
            <li>
              <Link href={projectsRoute.href} variant="navigation">
                Projects
              </Link>
            </li>
          </ul>
        </nav>
      </section>
    </SiteShell>
  );
}
