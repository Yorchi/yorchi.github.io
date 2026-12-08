# ADR-003 Semantic design tokens

**Status** Phase 0 technical default

## Context

Both themes must make shared component states readable and consistent.

## Decision

Define semantic CSS variables and apply them through Tailwind and shared primitives.

## Consequences

Theme changes center on token pairs. Review contrast and focus across themes. Component-local color choices would require duplicated review.

## Traceability

DS-001 and NFR-001. [SDD](../SDD.md) · [Architecture](../ARCHITECTURE.md)
