# ADR-004 · Draft in DB, publish immutable snapshot (read model)

Status: accepted

## Context

Public site must not depend on admin/API/DB at request time and must support rollback.

## Decision

Store drafts in Postgres; publish validates content, writes immutable snapshot JSON to S3, and builds the site from that snapshot.

## Consequences

Good: deterministic builds, rollback, public-site isolation. Bad: publish latency (minutes). Harder: instant live edits.

## Alternatives

Public site reads DB live; rejected due to runtime coupling and availability/cost risks.

## Revisit if

Content becomes user-generated or requires near-real-time updates.
