# ADR-007 CSS-first motion

**Status** Phase 0 technical default

## Context

The visual direction calls for restrained motion and support for reduced-motion preferences.

## Decision

Use CSS transitions for routine interactions. Consider Motion only for a specific interaction that CSS cannot implement cleanly.

## Consequences

Routine UI motion incurs little script overhead. Any introduced animation needs reduced-motion behavior and usability checks.

## Traceability

DS-001 and NFR-001–002. [SDD](../SDD.md) · [Architecture](../ARCHITECTURE.md)
