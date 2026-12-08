# ADR-006 Privacy-first analytics

**Status** Phase 0 technical default

## Context

Traffic measurement is optional and visitor data collection requires review.

## Decision

Ship with analytics disabled. Any later analytics proposal needs an approved measurement purpose, privacy and consent review, and a revised decision record before tracking is shipped.

## Consequences

The default artifact has no analytics requests. Future integrations must be assessed for data collection and performance.

## Traceability

NFR-005. [SDD](../SDD.md) · [Architecture](../ARCHITECTURE.md)
