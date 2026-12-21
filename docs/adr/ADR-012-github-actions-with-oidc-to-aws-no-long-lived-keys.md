# ADR-012 · GitHub Actions with OIDC to AWS (no long-lived keys)

Status: accepted

## Context

CI/CD must not store static AWS credentials.

## Decision

Use GitHub Actions workflows assuming AWS IAM roles via OIDC, scoped to repo/branch/environment.

## Consequences

Good: no long-lived keys, auditable deploys. Bad: initial IAM/OIDC setup complexity. Harder: non-GitHub CI.

## Alternatives

Stored AWS access keys or CodeBuild-only pipeline; rejected for secret/sprawl risk.

## Revisit if

Pipeline moves fully inside AWS.
