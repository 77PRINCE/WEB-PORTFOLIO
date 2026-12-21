# ADR-011 · IaC with AWS CDK (TypeScript); no VPC

Status: accepted

## Context

Infrastructure must be reproducible, reviewable, and consistent with TS monorepo.

## Decision

Use AWS CDK (TypeScript) stacks per concern; avoid VPC/NAT; tag resources; run cdk diff before deploy.

## Consequences

Good: typed infra, diff review, reusable constructs. Bad: CDK learning curve. Harder: teams standardized on Terraform.

## Alternatives

SST or Terraform; rejected for current stack/learning goals (SST reconsidered if Next.js+OpenNext adopted).

## Revisit if

Adopting Next.js+OpenNext or organization standardizes on Terraform.
