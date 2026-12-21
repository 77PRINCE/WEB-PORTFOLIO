# ADR-009 · Cognito (Essentials) for single-admin auth (MFA + passkeys)

Status: accepted

## Context

Admin exists from day one and needs secure managed auth without custom auth code.

## Decision

Use Amazon Cognito user pool: self-signup off, one admin group/user, MFA required, passkeys enabled, JWT authorizer in API Gateway.

## Consequences

Good: managed security, low code, free tier. Bad: AWS coupling and config nuance. Harder: custom auth UX.

## Alternatives

Auth.js with GitHub allowlist; rejected to avoid maintaining auth surface/adapter now.

## Revisit if

Need to eliminate AWS auth coupling or multi-provider requirements emerge.
