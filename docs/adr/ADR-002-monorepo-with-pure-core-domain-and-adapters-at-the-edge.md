# ADR-002 · Monorepo with pure core domain and adapters at the edge

Status: accepted

## Context

Code must be testable without cloud services and keep boundaries enforceable.

## Decision

Use a pnpm+Turborepo monorepo. packages/core holds pure domain/use-cases/ports; db/integrations/api are adapters; contracts are the leaf schema package.

## Consequences

Good: fast unit tests, swappable adapters, clear ownership. Bad: more upfront structure. Harder: quick hacks across layers.

## Alternatives

Framework-coupled routes with logic in handlers; rejected because it couples business rules to runtime/framework.

## Revisit if

Project stays tiny and never grows beyond a single static app.
