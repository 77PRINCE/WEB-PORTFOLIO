# ADR-007 · Hono on Lambda (Node 24, arm64) + API Gateway HTTP API

Status: accepted

## Context

Need a small, typed, low-cost API with JWT auth and throttling for admin/publish flows.

## Decision

Use Hono handlers on AWS Lambda behind API Gateway HTTP API (JWT authorizer). REST + OpenAPI generated from contracts.

## Consequences

Good: low cold start/cost, Zod-friendly, simple operations. Bad: Lambda limits/quirks. Harder: long-running jobs.

## Alternatives

Lambda Function URL + CloudFront; rejected for missing HTTP API features needed (route controls/auth patterns).

## Revisit if

HTTP API lacks required features or workload needs long-running compute.
