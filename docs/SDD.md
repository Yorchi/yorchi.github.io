# Yorchi portfolio software design document

Phase 0 baseline, 2026-12-03. Based on the product selections and specification in [Planificar Portafolio GitHub](https://chatgpt.com/c/6b11cf32-9200-83e8-9cba-0823ee8e474e) and the Phase 0 brief. Implementation and publication are later phases.

## Confirmed product decisions

| Decision | Baseline |
| --- | --- |
| Identity | Jorge Andrade, Senior Full-Stack Engineer, GitHub username `Yorchi` |
| Deliverables | Concise GitHub profile README in `Yorchi/Yorchi` and standalone portfolio in `Yorchi/yorchi.github.io` |
| Audience and language | English for recruiters, engineering managers, CTOs, engineers, potential clients and open-source developers |
| Design | Original Linear-inspired editorial design with selective bento layouts, dark and light themes |
| Project names | Publish actual approved product names |
| Stack and hosting | React + Vite with React Router Framework Mode static pre-rendering on GitHub Pages |
| Workflow | Specification-driven development with Codex and Claude Code |

Communicate engineering quality, architecture, end-to-end product ownership and AI engineering through evidence. A visitor should discover the role, evaluate projects and experience, validate the work through case studies and résumé, and find a verified contact channel. Highlight PHP, Laravel, React, TypeScript and Inertia.js, alongside relevant infrastructure and AI agent or MCP work.

P0 excludes a backend CMS, accounts, database, paid infrastructure, chatbot, contact form and live GitHub synchronization. Catalog filtering, bilingual content, custom domain and interactive features may be considered in later releases.

## Functional requirements

| ID | Route or surface | Priority | Acceptance |
| --- | --- | --- | --- |
| FR-001 | `/` | P0 | Show hero with role and specialization, selected work, engineering expertise and contact in that order. Primary action reaches work. Résumé and GitHub are easy to find. |
| FR-002 | `/projects/` | P0 | List published projects with approved cover, title, summary, category, stack and optional lifecycle status. Keep the initial catalog simple. |
| FR-003 | `/projects/alphora-signals/` and `/projects/domio/` | P0 | Publish standalone case studies with ownership, architecture, trade-offs, outcomes and metadata. |
| FR-004 | `/about/` | P0 | Present verified experience and the owner's approach to architecture, maintainability, leadership and AI-assisted engineering. |
| FR-005 | `/resume/` | P0 | Serve a searchable, accessible, print-friendly HTML résumé using the About career data. Offer a PDF only when approved and available. |
| FR-006 | `/contact/` | P0 | Present verified professional channels. A verified email may add a mail link and optional copy interaction. |
| FR-007 | `/writing/`, `/writing/:slug/` | P1 | Render published MDX articles. Include the listing and navigation only after the first article is published. |
| FR-008 | GitHub profile README | P0, separate repository | Use the same identity and verified claims, summarize expertise and selected work, and link to the live portfolio. Omit external stats widgets, visitor counters and animated contribution graphics. |
| FR-009 | `/404.html` | P0 | Provide a useful static recovery page with Home and Projects links. Unknown paths return HTTP 404. |

## Non-functional requirements

| ID | Requirement |
| --- | --- |
| NFR-001 | Target WCAG 2.2 AA in both themes. Support semantics, keyboard access, visible focus, readable contrast, appropriate alternatives and reduced motion. |
| NFR-002 | Support 320px and wider without page-level horizontal overflow. Use responsive, sized images and stable layouts. Core content and links work with JavaScript disabled. |
| NFR-003 | Provide page titles, descriptions, canonical URLs, Open Graph metadata, a sitemap and robots policy. Include only published canonical pages in the sitemap. |
| NFR-004 | Use strict TypeScript and validated local content with a single source for career data and publication. Keep runtime dependencies and client JavaScript small. |
| NFR-005 | Keep secrets, private customer or employer data, and unapproved assets out of the public repository and build. Ship without analytics by default. |
| NFR-006 | Reproducibly build and verify the static artifact before deployment. Direct visits, refreshes and client navigation reach every published route. |

See [architecture](ARCHITECTURE.md), [content contracts and publication rules](CONTENT_GUIDELINES.md), [testing](TESTING_STRATEGY.md), [deployment](DEPLOYMENT.md) and the [PR roadmap](IMPLEMENTATION_PLAN.md).
