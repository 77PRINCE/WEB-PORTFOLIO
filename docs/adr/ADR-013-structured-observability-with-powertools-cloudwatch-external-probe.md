# ADR-013 · Structured observability with Powertools + CloudWatch + external probe

Status: accepted

## Context

Need debuggable serverless operations with low overhead.

## Decision

Use Powertools for Lambda structured logs/metrics/traces, CloudWatch alarms/dashboards, and an external uptime probe.

## Consequences

Good: standard, low-cost baseline. Bad: less rich than full APM. Harder: deep distributed tracing UX.

## Alternatives

Third-party APM; rejected as premature/costly for v1.

## Revisit if

Debugging needs outgrow CloudWatch/Powertools.
