# Content guidelines

Write in English with a direct, technical voice. Attribute personal ownership accurately, explain decisions and trade-offs, and substantiate outcomes. Use Jorge Andrade and Senior Full-Stack Engineer consistently across the site and profile. Use real approved product names. Public source code is optional for commercial work.

## Build-time contracts

| Record | Required | Optional |
| --- | --- | --- |
| Shared project or article metadata | Unique stable slug within its collection, title, summary, publication status | SEO title and description overrides |
| Project | Category, stack, approved cover and social image, MDX body | Featured order, lifecycle status, approved public URLs, additional media, architecture, decisions, outcomes and repository visibility |
| Article | Publication date for published entries, MDX body | Updated date, tags, social image |
| Experience | Employer, role, start month, end month or ongoing marker, approved responsibilities | Verified achievements, employer URL |
| Profile | Public name, title, introduction and approved GitHub URL | Location, contact email, LinkedIn and résumé PDF reference |
| Technology | Name and capability group | Public documentation link |
| Media | Asset path or approved URL, text alternative or explicit decorative treatment | Caption, credit and longer description |

Project categories are SaaS, Enterprise Applications, AI Engineering, Infrastructure and Open Source. Keep publication status (`draft` or `published`) separate from product lifecycle. Use lowercase kebab-case slugs and valid ISO dates. Validate metadata with Zod, check chronological consistency, reject duplicate slugs and final paths, and require referenced public assets to exist. Derive canonical URLs from route inventory and site origin.

## Editorial structure

Start case studies with overview, problem and personal role. Explain solution, architecture, technical decisions and engineering challenges. Close with verified results, stack, lessons and approved links. Distinguish shipped, planned and illustrative work. An approved qualitative result can stand on its own when a verified metric is unavailable.

Keep About focused on career history and engineering approach. Render the same experience records in the searchable and print-oriented HTML résumé. Group expertise by capability. Keep the GitHub profile concise and send readers to the site for deeper evidence.

## Publication rules

1. Review the content and assets before committing public material. Obtain permission for employer or client names, screenshots, logos and diagrams. Remove secrets, customer identifiers, sensitive operational details and private contact data. Strip sensitive media metadata.
2. Keep sensitive drafts and assets outside the public repository. A draft flag controls rendering, while repository history remains public.
3. Publish only approved records with complete required fields and working links. Exclude drafts from the pre-render inventory, navigation, cards, sitemap, deployed bundles and public assets. Import or compile only publishable bodies into the public build and inspect the artifact for draft leakage.
4. Keep optional links, PDF downloads and quantitative claims absent until verified. Include Writing navigation and routes only once an article is published.
5. Review supplied changes to public slugs for link impact before publishing. Update canonical metadata and internal links together.

## Open content register

| Item | Evidence needed | Release effect |
| --- | --- | --- |
| Professional contact | Confirm LinkedIn URL, professional email and any additional channels. Check GitHub URL. | Publish only verified channels. |
| Featured projects | The owner approved the copy and media for [Alphora Signals](../app/content/projects/alphora-signals.mdx) and [Domio](../app/content/projects/domio.mdx) on December 3, 2026. | Both case studies are marked published. |
| Screenshots and diagrams | Alphora Signals uses its public sample-data demo and approved architecture diagrams. Domio uses an isolated copy with synthetic demo data. | The current Domio images are approved for publication and may be replaced later. |
| Results | Confirm metrics, time windows, baselines, attribution and public clearance. | Omit unverified numbers. |
| Experience and résumé | The supplied CV establishes initial role dates and responsibilities. Confirm whether to offer a public PDF and provide evidence for any quantitative outcomes before adding them. | Verified data supports both HTML pages. PDF is optional. |
| Writing | The engineering case studies draw on the approved Alphora Signals and Domio specifications. | Published articles separate implemented designs from architecture proposals. |

## Authoring in the repository

- Keep approved professional records in `app/data/profile.ts`, `app/data/experience.ts` and `app/data/technologies.ts`. Profile may be empty until approved. Use technology IDs in each project's `stack`. Outcomes require `verified: true`. Supply a unit and time window when reporting a numerical result.
- Add .mdx files under `app/content/projects/` or `app/content/articles/`. Start each file with YAML between two `---` lines, using the fields in [the content schemas](../app/lib/content/contracts.ts). A stable lowercase slug is unique within its collection. Quote article dates as `YYYY-MM-DD` and experience dates as `YYYY-MM` or `YYYY` when only a year is known. Preserve overlapping roles as separate entries. Use `end: null` for an ongoing experience entry.
- Use Markdown or static JSX such as figure, figcaption and details. Published bodies are rendered at build time. Imports, exports and executable expressions are unavailable. Use root-relative internal page links and HTTPS for external media.
- Store local content assets in `app/content/assets/` and reference them as `/media/<filename>` in metadata or in the MDX body. The build checks these references and emits assets referenced by published content. Keep `public/media/` reserved to prevent drafts or unreferenced media from bypassing publication filtering.
- Run `pnpm build` to validate the inventory and generate static HTML. Restart the dev server after editing content or adding entries. Projects sort by featured order then slug. Articles sort by publication date descending then slug. Writing appears in navigation after the first article is published.
- Published titles and descriptions must be unique across the site. Supply SEO overrides only when needed. Projects require an approved social image. Articles can use an approved image or inherit the portfolio card. Use a descriptive alternative for sharing images.

### Project case studies

- Use the cover for the lead figure and `media` for the screenshot gallery. The template skips repeated image URLs. Supply meaningful alternative text and use captions or descriptions for detail that needs explanation.
- Use `architecture.explanation` for a visible description of components and data flow, and optionally provide `architecture.diagram` using the media contract. Use `decisions` entries with `title`, `decision`, `rationale` and optional `tradeoffs`. Use the existing verified outcome contract for results.
- Put development state in `lifecycle`, such as `Planned`. The `status` field independently controls publication of the case study. For private source, use `repository.visibility: private` without a URL. For public source, use `repository.visibility: public` and provide its approved HTTPS URL.
- Start MDX body headings at level two. The template creates fragment IDs for headings, including suffixes for repeated titles. Level-two and level-three headings appear in the contents along with any structured sections that have content.
