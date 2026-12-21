# ADR-001 · TypeScript end to end

Status: accepted

## Context

Need one language across site, admin, API, contracts, and infra for a solo-maintained platform.

## Decision

Use TypeScript (strict) end to end. Shared Zod schemas in packages/contracts provide validation, inferred types, and form/API contracts.

## Consequences

Good: one mental model, shared contracts, strong refactors. Bad: some infra/data tasks are more verbose than Python. Harder: hiring for non-TS stacks later.

## Alternatives

Python API (FastAPI) with duplicated schemas; rejected due to drift risk and extra cognitive load.

## Revisit if

Owner is far stronger in Python and accepts duplicated schemas.
