# GitHub Pages deployment

The production repository is `Yorchi/yorchi.github.io`. The canonical origin is `https://yorchi.github.io`, with a root base path and trailing slashes on directory pages. The separate profile repository has its own release process. This workflow implements the static delivery in ADR-001 and verifies FR-009 and NFR-003/NFR-006 before uploading the artifact. [Architecture](ARCHITECTURE.md)

## Repository setup and approval

1. A maintainer with repository write access publishes the reviewed portfolio source through the normal pull request process. Keep `main` as the default branch and require passing CI before merging. [Protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
2. The repository owner or administrator opens **Settings → Pages**, sets **Source** to **GitHub Actions**, and verifies **Enforce HTTPS** and the default `yorchi.github.io` domain. Permit GitHub-authored Actions in the repository policy. The workflow assumes Pages is already configured and does not change these settings. [Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. Open **Settings → Environments → github-pages**. Allow deployments only from branch `main` and configure the required reviewers for production. Decide whether to prevent self-review and administrator bypass according to who can approve the release. [GitHub deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
4. After the release is approved, open **Actions → CI → Run workflow**, select `main`, and check **Deploy the current main revision to GitHub Pages after validation**. To enable automatic deployment on pushes to `main`, set the repository Actions variable `PAGES_DEPLOY_ENABLED` to `true` under **Settings → Secrets and variables → Actions → Variables**. An environment-scoped variable is unavailable to the verification job. Review the pending `github-pages` job when prompted.

## Workflow and permissions

The [CI workflow](../.github/workflows/ci.yml) runs validation on pull requests, pushes to `main`, and manual runs. The release gate reports its decision in the verification log. Only the production repository and `refs/heads/main` can upload a Pages artifact. A push requires the repository variable `PAGES_DEPLOY_ENABLED=true`. A manual run requires the deploy input. Production runs share a concurrency group. An active run is kept, while a newer queued run can replace a pending run. After environment approval, the deployment job checks that its revision is still the tip of `main`. [GitHub Actions concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)

The build uses pinned Node and pnpm with a frozen lockfile. `pnpm stage:pages` copies the static client build into `build/pages`. It omits hidden build files and the framework SPA fallback. Every published route has an `index.html` and route data. The artifact also contains public scripts, styles, images, fonts, sitemap, robots policy, and root `404.html`. Artifact validation and Chromium tests run against the staged directory before upload. GitHub Pages serves the root recovery document with an HTTP 404 for unknown URLs. [Custom 404 documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)

| Job | Token permissions |
| --- | --- |
| Verify and upload | `contents: read` |
| Deploy | `contents: read` to verify the current branch revision, `pages: write` to create the deployment, and `id-token: write` for Pages OIDC |
| Live smoke tests | `contents: read` |

The workflow uses GitHub's run token and Pages OIDC. It needs no personal access token, deploy key, or repository secret. The artifact is retained for seven days. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Post-deployment verification

The smoke job runs automatically against `https://yorchi.github.io` after Pages reports success. It checks every sitemap route for a direct HTTP 200, static heading, and canonical URL. It also checks homepage and project assets, client route data, robots and sitemap, and an unknown nested URL for a real 404 with recovery links. It retries to allow for Pages propagation. Run `node smoke-pages.mjs` to repeat these checks.

In a browser, open both project URLs directly and refresh each. Confirm the cover, screenshots, fonts, and navigation render and that a client-side navigation between pages succeeds. Follow the résumé and contact links and confirm HTTP redirects to HTTPS. Record the deployed commit SHA, workflow URL, and smoke result as release evidence.

## Rollback

- If verification or the deploy job fails before publishing, inspect the failed step and correct the issue through `main`. Rerun only if the run still represents current `main`.
- If a release is live and broken, identify the last verified deployment and its source SHA in the `github-pages` history. Revert the faulty changes through an approved pull request to `main`. The revert creates a new head that can pass the branch guard. Run or approve the resulting deployment and repeat the smoke checks. Retain the broken and recovery run links.
- To pause automatic releases, unset `PAGES_DEPLOY_ENABLED`, leave the manual deploy input unchecked, and reject or cancel pending deployments. A failed smoke check is an alert to investigate and does not automatically revert live content.

## Current release status

The staged output passed 34 Vitest tests, 16 Playwright tests, and all artifact checks. The loopback smoke run verified 11 published pages, 36 assets, route data, sitemap, robots, and an HTTP 404 with recovery markup.

GitHub's public repository metadata reports that Pages is enabled and `main` is the default branch. The existing HTTPS homepage responds. Both new project URLs and the sitemap returned 404 when checked. Pages source, HTTPS enforcement, and environment rules still require an authorized settings check. Live verification begins after the approved release.

