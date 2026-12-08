# ADR-001 Static pre-rendering

**Status** Accepted in the Phase 0 brief

## Context

GitHub Pages serves static files and direct deep links and readable first responses are required.

## Decision

Use React + Vite and React Router Framework Mode with runtime SSR disabled. Pre-render every published canonical page from an explicit inventory and serve a dedicated static 404.

## Consequences

Hash routing changes the public URL scheme. Browser-only rendering requires host rewrites or a redirect workaround. Pre-rendering adds build checks for HTML, route data and assets.

## Traceability

FR-003, FR-009, NFR-002, NFR-003 and NFR-006. [SDD](../SDD.md) · [Architecture](../ARCHITECTURE.md)
