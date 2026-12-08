# Architecture

The portfolio is a static site built with React, Vite and React Router Framework Mode. The profile README has its own repository and release cycle. Requirements are in the [SDD](SDD.md).

## Boundaries and data flow

| Layer | Responsibility |
| --- | --- |
| Content | Repository-owned MDX in `app/content/projects/` and `app/content/articles/`. Typed profile, experience, technology and social data in `app/data/`. |
| Domain | Content discovery, schemas, publication validation and the canonical route inventory in `app/lib/content/`. |
| Presentation | Route modules under `app/routes/`, feature modules under `app/features/`, shared layout and UI under `app/components/`. Route metadata derives from validated content. |
| Design system | Semantic CSS variables and global typography in `app/styles/`, applied through Tailwind utilities and shared components. |
| Infrastructure | Vite and Router build, artifact validation, CI and GitHub Pages delivery. |

The build validates local sources, selects published entries and supplies the same inventory to route pre-rendering, navigation, sitemap and link checks. About and Résumé read the same career records. Loaders read public data during the build. Client navigation consumes generated route data. Keep browser APIs out of build-time execution and keep route components free of publication logic.

Supporting defaults from planning are strict TypeScript, pnpm, Tailwind CSS, Lucide React, MDX, Zod, Vitest, React Testing Library, Playwright, axe-core and GitHub Actions. Resolve compatible versions in the foundation PR. Motion is conditional under ADR-007.

## Static routing

Set `ssr: false` and explicitly enumerate pre-render paths, including `/` and each published project or article slug. Each canonical directory URL must have a generated `index.html`. Keep public paths root-relative at `https://yorchi.github.io/` and use a trailing slash for directory-page canonicals. Preserve the generated client assets and route data beside the documents. Server actions and runtime server loaders are outside this topology.

Serve a standalone `404.html` at the artifact root with absolute-path recovery links and no redirect. The artifact may contain framework fallback output during build. Exclude it from the published artifact and test with fallback rewrites disabled. Internal links should work as ordinary anchors and may be enhanced by hydration. [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering)

Generate route-specific titles, descriptions, canonicals and social metadata from public records. Use the portfolio sharing image by default and use approved project or article images when supplied. The homepage includes Person and WebSite structured data from the public identity. After pre-rendering, the build validates metadata in the generated HTML and emits sitemap.xml and robots.txt from the same published route inventory. Exclude the 404 document from indexing and the sitemap.

## DS-001 design system

Use an original editorial layout with restrained typography, layered surfaces and selective bento sections. Define semantic tokens for canvas, surface, raised surface, primary and muted text, borders, accent, focus, interactive state, spacing, radius and typography. Verify token pairings in both themes. Geist and Geist Mono are recommended, with suitable fallbacks and self-hosting subject to license review.

| Constraint | Value |
| --- | --- |
| Container and reading measure | 1200px maximum and 680–760px reading width |
| Mobile, tablet, desktop gutter | 20px, 32px, 48px |
| Mobile, tablet, desktop bento | 1, 6, 12 columns, preserving DOM and focus order |
| Spacing | 4px base, 16–24px bento gap, 64–128px section spacing |
| Card radius | 12–16px |
| Desktop / mobile type | Display 64–72 / 36–44px, H1 48 / 36px, H2 36 / 28px, H3 24 / 22px, large body 18 / 17px, body 16px, small 14px, caption 12px |

Theme control supports system, light and dark. Keep state local except for shared theme preference through context. Use CSS system preference as the baseline and persist explicit choices locally. Ensure usable first paint and hydration. Avoid gratuitous gradients, animated backgrounds and decorative skill meters.

Build button, link, badge, card, project card, bento grid, section heading, navigation, theme control and footer first. Add timeline, technology groups, case-study layout, accessible diagrams, table of contents, code blocks, callouts, breadcrumbs, empty and error states as needed. CSS motion targets are 120ms button, 180ms card, 150–200ms theme and 200–250ms mobile navigation. Optional entrances are 300–400ms. Reduced motion suppresses nonessential transitions. Essential content remains available immediately.

## Decision index

| ADR | Scope |
| --- | --- |
| [001](adr/001-static-prerendering.md) | Framework Mode, static routing and GitHub Pages |
| [002](adr/002-build-time-content.md) | Repository content and publication |
| [003](adr/003-semantic-design-tokens.md) | Theme tokens and Tailwind |
| [004](adr/004-minimal-state.md) | State ownership |
| [005](adr/005-progressive-enhancement.md) | Useful HTML before hydration |
| [006](adr/006-privacy-first-analytics.md) | Analytics policy |
| [007](adr/007-css-first-motion.md) | Interaction motion |
