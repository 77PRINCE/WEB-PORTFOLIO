# ADR-006 · Admin is a separate Vite + React SPA

Status: accepted

## Context

Admin needs authenticated CRUD/interactivity but public site must ship near-zero JS.

## Decision

Build admin as a separate Vite+React SPA (TanStack/React Hook Form/Zod) on admin subdomain; never import admin code into site.

## Consequences

Good: clean CSP/auth/deploy separation and lean public bundle. Bad: two apps to maintain. Harder: shared UI behavior duplication.

## Alternatives

/admin inside the public site app; rejected due to bundle/CSP coupling risk.

## Revisit if

Maintenance cost of two apps outweighs separation benefits.
