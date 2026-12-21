# ADR-008 · PostgreSQL on Aurora Serverless v2 (Data API) with Drizzle

Status: accepted

## Context

Need relational integrity and JSONB for blocks while avoiding VPC/NAT/connection-pool ops burden.

## Decision

Use Aurora Serverless v2 PostgreSQL (min 0 ACU, Data API enabled) with Drizzle schema/migrations.

## Consequences

Good: SQL/JSONB fit, AWS-native, no VPC. Bad: resume latency when paused. Harder: always-on instant admin at idle.

## Alternatives

DynamoDB (rigid modelling) or Neon/Supabase (not AWS-native for this stack); rejected for v1 tradeoffs.

## Revisit if

Resume latency hurts admin UX or a pure free-tier path is required.
