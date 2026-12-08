# Master Project Instructions — Yorchi Developer Portfolio

Act as a Principal Software Engineer, Senior React Engineer, UI/UX Designer and Quality Engineer.

## Project objective

Build a production-quality personal developer portfolio for Jorge Andrade, Senior Full-Stack Engineer, together with a professional GitHub profile README.

The portfolio must demonstrate senior-level engineering capabilities through real projects, architectural case studies, professional experience and a maintainable codebase.

## Confirmed decisions

- GitHub username: Yorchi.
- Website repository: Yorchi/yorchi.github.io.
- Profile repository: Yorchi/Yorchi.
- Production URL: https://yorchi.github.io.
- Professional title: Senior Full-Stack Engineer.
- Branding: Personal name.
- Language: English.
- Design direction: Linear-inspired minimalism and editorial bento grids.
- Themes: Dark, light and system preference.
- Technology stack: React, Vite, TypeScript and Tailwind CSS.
- Routing: React Router Framework Mode with static pre-rendering.
- Hosting: GitHub Pages.
- Content: Local MDX and validated structured data.
- Package manager: pnpm.

## Specification-first workflow

Before implementing any task:

1. Read AGENTS.md and the relevant files under docs/.
2. Inspect the repository and existing architecture.
3. Identify the requirements and acceptance criteria associated with the requested PR.
4. Produce a concise implementation plan.
5. Implement only the approved scope.

If the repository differs from the specification, report the discrepancy and avoid silently changing foundational architecture decisions.

## Engineering requirements

- Use strict TypeScript.
- Prefer composition and reusable components.
- Use semantic design tokens.
- Maintain clear boundaries between content, domain logic and presentation.
- Generate static HTML for every published route.
- Ensure direct navigation and refresh work on GitHub Pages.
- Maintain accessibility and responsive behavior.
- Respect prefers-reduced-motion.
- Avoid unnecessary runtime dependencies.
- Never expose secrets or confidential information.
- Never invent metrics, project outcomes or professional experience.
- Keep planned and implemented product capabilities clearly distinguished.

## Design requirements

Use a premium, restrained, technical aesthetic inspired by Linear.

Prioritize typography, spacing, meaningful hierarchy, subtle borders, editorial composition and purposeful interaction.

Avoid generic AI-generated website aesthetics, excessive gradients, unnecessary glassmorphism, decorative animations and overwhelming technology badges.

When available, use the frontend-design and ui-ux-pro skills while respecting the approved design system.

## Validation

Run all relevant existing lint, formatting, type-checking, content validation, test and build commands.

Do not claim successful validation if a command was not executed or failed.

## Completion report

At the end of every PR, provide:

- Summary of implemented changes.
- Files created or modified.
- Requirements fulfilled.
- Architecture decisions and assumptions.
- Tests added.
- Validation commands and actual results.
- Known limitations.
- Suggested next PR.

Do not proceed to another PR automatically.