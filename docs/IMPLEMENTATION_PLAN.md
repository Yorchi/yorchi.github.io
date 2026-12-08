# Implementation plan

Phase 0 establishes the baseline. Each later PR should name its requirement and ADR references, dependencies, verification evidence and any remaining publication gates. Merge by dependency. Draft content may support local implementation with safe fixtures.

| Phase / PR | Scope | Depends on | Exit evidence |
| --- | --- | --- | --- |
| 0 / PR-00 | SDD, architecture and DS-001, content rules, testing, deployment, ADRs and agent instructions | Planning decisions | Internal consistency, traceability and open-content register reviewed |
| 1 / PR-01 | Scaffold React Router Framework Mode, Vite, strict TypeScript and pnpm. Establish lint, typecheck and initial CI. Prove root and nested output through a static server. | PR-00 | Frozen install, successful build and direct nested URL proof |
| 2 / PR-02 | Design tokens, shared UI, typography, responsive shell, navigation and accessible theme switching | PR-01 | Both themes, keyboard, reduced motion and mobile layout verified |
| 3 / PR-03 | Content schemas, local MDX, career data, publication filtering and canonical inventory | PR-01 | Validation failures tested, draft content absent from production artifact |
| 4 / PR-04 | Home, About, résumé and Contact | PR-02, PR-03 | FR-001 and FR-004–006 verified, HTML résumé print checked |
| 4 / PR-05 | Project catalog and case-study templates, approved featured cases and social metadata | PR-02, PR-03 and owner content clearance | FR-002–003 verified, case studies load directly with approved evidence |
| 5 / PR-06 | Sitemap, robots, custom 404, and release test coverage across the production build | PR-04, PR-05 | Tests cover FR-009 and NFR-001–006, routes and assets verified under static hosting |
| 6 / PR-07 | Pages workflow, environment configuration, first production deployment and rollback rehearsal | PR-06 and repository settings access | Passing live smoke, known-good artifact or source SHA recorded |
| 6 / profile PR | Publish the separate GitHub profile README, align identity and verify cross-links | Phase 0 baseline, approved profile copy and live portfolio for publication | GitHub renders the profile and portfolio links resolve |
| 7 / PR-08 | P1 writing index and articles, conditional navigation | PR-07 and at least one approved article | FR-007 verified, zero-article artifact still excludes writing routes and links |

Use the corresponding row as the implementation brief for Codex or Claude Code. Load [agent guidance](../AGENTS.md), implement the named scope, verify the exit evidence and record results in the PR. Keep deployment disabled until the required P0 content and release gates pass. Resolve approved scope changes in the relevant specification before implementation.
