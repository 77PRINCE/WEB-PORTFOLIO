# ADR-005 · Public site is static (Astro), rebuilt on publish

Status: accepted

## Context

Public portfolio needs top performance, low cost, and simple operations.

## Decision

Build the public site as static Astro output from snapshot data; deploy to S3+CloudFront; rebuild on publish.

## Consequences

Good: best performance/cost, zero runtime origin for pages. Bad: publish delay. Harder: highly dynamic per-request personalization.

## Alternatives

Next.js 16 with on-demand revalidation (ISR); rejected for v1 complexity/runtime cost.

## Revisit if

Publish latency becomes unacceptable or build time exceeds ~10 min.
