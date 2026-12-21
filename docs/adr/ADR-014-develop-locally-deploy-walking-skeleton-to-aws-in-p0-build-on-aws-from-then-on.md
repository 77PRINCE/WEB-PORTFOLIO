# ADR-014 · Develop locally, deploy walking skeleton to AWS in P0, build on AWS from then on

Status: accepted

## Context

Avoid throwaway backend adapters while still proving real deployment early.

## Decision

Develop locally; deploy a real P0 walking skeleton to AWS staging early; no interim Supabase/Firebase backend. Use managed Postgres only as temporary DB fallback behind same ports if blocked.

## Consequences

Good: real pipeline early, no adapter rewrite. Bad: some AWS setup upfront. Harder: instant backend without AWS account.

## Alternatives

Prototype on Supabase/Firebase then migrate; rejected due to duplicate adapters and model mismatch (Firebase).

## Revisit if

AWS setup blocks progress for weeks (then DB-only fallback behind same ports).
