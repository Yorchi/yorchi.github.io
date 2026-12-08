# ADR-005 Progressive enhancement

**Status** Phase 0 technical default

## Context

Visitors need readable case studies and reliable links before hydration or when JavaScript fails.

## Decision

Ship meaningful HTML and anchor navigation. Enhance theme controls, mobile navigation and internal transitions in the browser while retaining access to routes without JavaScript.

## Consequences

Verify direct and no-JavaScript visits. Client-only rendering would make basic content depend on successful hydration.

## Traceability

FR-001–006, NFR-002 and NFR-006. [SDD](../SDD.md) · [Architecture](../ARCHITECTURE.md)
