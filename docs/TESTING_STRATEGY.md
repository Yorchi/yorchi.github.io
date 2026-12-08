# Testing strategy

Verify requirements against the production artifact as well as source-level behavior. The portfolio CI job runs on pull requests and pushes to `main` with read-only repository permissions and no deployment credentials.

| Layer | Coverage | Tool |
| --- | --- | --- |
| Static checks | Formatting, lint, strict types and validated content | Repository scripts, TypeScript and Zod |
| Unit | Invalid fields, duplicate slugs and paths, publish status, canonical generation, deterministic inventory | Vitest |
| Component | Theme fallback and persistence, navigation controls, optional fields, focus, shared résumé data and card links | Vitest and React Testing Library |
| Integration | Compile a fixture through the real Vite content plugin and check that draft routes, bodies, and draft-only media stay out of the public inventory and bundle | Vitest and Vite |
| Artifact | Each public URL has HTML and required data/assets, sitemap matches inventory, draft bodies/assets absent, root 404 present | Build verification plus static server |
| Browser | Direct navigation and refresh, client navigation, Back, mobile menu, themes, no-JS content, missing path status and résumé printing | Playwright |
| Accessibility | Semantic landmarks, contrast, keyboard/focus order, skip links, both themes, reduced motion and diagrams | axe-core and manual review |
| Release | Performance and metadata inspection, public links, approved claims and media, production smoke | Lighthouse, manual review and HTTP/browser checks |

## Run the CI checks locally

Use the Node version in `.node-version` and the pnpm version in `package.json`. Run from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm stage:pages
export PORTFOLIO_STATIC_DIR=build/pages
pnpm verify:artifact
pnpm exec playwright install chromium
pnpm test:e2e
```

GitHub Actions also installs Chromium's Linux system dependencies. The package and browser installation steps use the network. Browser assertions use a loopback server that serves the staged `build/pages` directory and returns the standalone 404 with HTTP 404. They verify external contact URLs as link attributes. The CI checks use local responses until the post-deployment smoke job. [Deployment verification](DEPLOYMENT.md)

The artifact check covers all published HTML, route data, local assets, sitemap, robots policy, and recovery markup under FR-009 and NFR-003/NFR-006. The build separately validates rendered SEO metadata. Playwright exercises the public shell, theme selection, nested routes, résumé printing, and Contact on desktop and at 320px. Axe scans all published routes and the recovery document in both themes under NFR-001 and NFR-002. Clipboard success and denial use component fixtures while the public profile has no approved email address.

## Verification record

On December 8, 2026, the local CI sequence passed with Node 24.22.3, pnpm 11.25.0, and the Playwright-pinned Chromium. Results included 34 Vitest tests, 16 Playwright tests, and successful SEO and artifact validation for 11 published routes. Temporary build regressions confirmed that an unexpected sitemap entry, a missing project description, and an indexable 404 each fail validation. The hosted GitHub Actions job has yet to run for these changes.

## Release checklist

- Verify FR-001–006 and FR-009 at desktop and mobile widths including 320px. Check key flows in Chromium, Firefox and WebKit before launch.
- With JavaScript disabled, verify headings, case study content and standard links. With JavaScript enabled, verify generated data requests and hydration without console errors.
- Check route-specific metadata, canonicals, social images, robots and sitemap. Test an arbitrary nested missing URL for a real 404 and recovery links.
- Validate attachment URLs and external links. Manually inspect print preview and publication permissions. Verify FR-008 on the profile itself. For P1, cover FR-007 with zero and multiple published articles.
- Record Lighthouse mobile measurements on home and representative case study. Review regressions, oversized assets and layout shifts. Numerical score or bundle gates remain to be set if needed after baseline measurement.
- Record manual accessibility findings and remediation. Automated scans supplement manual review. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

The CI job fails on errors in any required step. GitHub branch protection and deployment configuration are separate repository settings. The release gate still includes Firefox, WebKit, assistive-technology review, and live smoke checks. [SDD requirements](SDD.md)
