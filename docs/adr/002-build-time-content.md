# ADR-002 Build-time content

**Status** Phase 0 technical default

## Context

Case studies and articles need rich content. Public profile and career data are used across multiple pages.

## Decision

Use repository MDX and structured TypeScript data, with build-time Zod validation and publication filtering.

## Consequences

Content changes require a rebuild and editorial review. A shared inventory prevents drift between routes and discovery surfaces. A hosted CMS would add infrastructure.

## Traceability

FR-002–005, FR-007, NFR-003–005. [SDD](../SDD.md) · [Architecture](../ARCHITECTURE.md)
