# CLAUDE.md

Read `docs/design/00-README.md` and `docs/design/portfolio_best_practices.md` before any task.

- The design docs are the spec; change them via ADR before changing code.
- TypeScript strict (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`); no `any`; Zod schemas in `packages/contracts` are the single source of truth.
- Respect package boundaries (`contracts <- core <- db/integrations <- api`; `contracts <- ui <- site/admin`).
- Blocks are pure; ship zero JS by default; images use processed variants or reserved media slots.
- Every change is logged with Major/Minor severity and workspace category in `docs/engineering-log.md`.
- Run `pnpm verify` and report real output before saying done.
- Never weaken a gate; never commit secrets; never run destructive commands without approval.
- Missing info: use `{{PLACEHOLDER}}` and append a bullet to `docs/design/info_from_you.md`.
