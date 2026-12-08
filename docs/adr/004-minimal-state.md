# ADR-004 Minimal state

**Status** Phase 0 technical default

## Context

Portfolio interactions have limited shared state.

## Decision

Use local component state, React Context for the theme, and URL parameters when navigation state requires them.

## Consequences

Component ownership stays explicit. Reassess if a later requirement introduces substantial shared state. Redux and Zustand add overhead to this scope.

## Traceability

DS-001 and NFR-004. [SDD](../SDD.md) · [Architecture](../ARCHITECTURE.md)
