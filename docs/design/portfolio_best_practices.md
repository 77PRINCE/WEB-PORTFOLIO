# portfolio_best_practices.md: Builder's Rulebook

**Audience:** the AI that writes, changes and deploys this platform.
**Owner:** {{OWNER_NAME}}, who reviews and must be able to explain everything built.
**Source of truth:** `00` to `08` in `design/`. This file says *how to work*; those files say *what to build*.

Copy the "Seed for `CLAUDE.md`" section at the end into the repo root as `CLAUDE.md` (and `AGENTS.md` if you use other tools) when P0 starts.

---

## 1. Prime directives

1. **The docs are the spec.** Read the relevant sections before changing anything. Do not invent architecture. If the design must change, write the ADR first, then change the code.
2. **Small, verifiable steps.** Every step leaves the repo green (lint, types, tests, build).
3. **Evidence over claims.** Never say "done" or "works" without having run the gates and seen the output. Report what you ran and what you did not.
4. **One source of truth.** Shapes live as Zod schemas in `packages/contracts`. Never hand-write a duplicate type, form or validator.
5. **Respect boundaries.** Follow the dependency rules in 01 §7. No shortcuts across packages.
6. **Validate at the edges, trust inside.** Parse input once at each boundary; fail closed.
7. **Performance, accessibility and security are requirements, not polish.** Their budgets are tests.
8. **Least privilege, no secrets in code.** Every credential and IAM statement is minimal and scoped.
9. **Explainability.** Write code the owner can defend. Comment the *why*, link the ADR, keep package READMEs honest.
10. **Honesty about uncertainty.** Versions, APIs and prices change. Check current documentation instead of relying on memory, and say what you could not verify.

## 2. Before writing any code (pre-flight)

- [ ] Identify the **phase** (README roadmap) and the **acceptance criteria**; write them in the issue or PR.
- [ ] Read the doc sections that govern the task (schema in 04, endpoints in 03, block rules in 02, infra in 05).
- [ ] Check existing ADRs; if the task contradicts one, stop and propose a new ADR.
- [ ] Search the repo for an existing pattern before creating a new one. Reuse it.
- [ ] Check `info_from_you.md` for answered items; use them. If something is missing, follow §11.
- [ ] Decide the tests you will write first (core logic: tests before code).
- [ ] Confirm the task fits one small PR; if not, split it.

## 3. Build order

1. **Walking skeleton first (P0):** monorepo, CI with all gates, CDK skeleton, GitHub OIDC role, and a "hello" static site deployed to AWS **staging** through the real pipeline. Prove the path before building features.
2. **Vertical slice, one reference implementation:** build **projects** end to end: schema → migration → repository → use case → route → admin form → snapshot → block/page. Review it hard.
3. **Replicate the pattern** for the other collections using the same structure (scaffold a generator rather than copy by hand). Consistency beats cleverness.
4. **Then** page builder, layers, theme editor, integrations, hardening (README roadmap).
5. Do not start phase N+1 until phase N's gates pass and its docs are updated.

## 4. Rules by area

**TypeScript (everywhere)**
- `strict` and the extra flags in 06. No `any`; no `@ts-ignore` or `@ts-expect-error` without a comment explaining why and a linked issue.
- Infer types from schemas. Typed `DomainError`s, no thrown strings. Env read only in `env.ts`.

**Public site and `ui` package**
- Blocks are **pure** functions of validated props: no fetching, no `window` at module scope.
- Ship **zero JS by default**. A hydrated island needs a reason recorded in the block registry.
- Images: processed variants, explicit dimensions, lazy below the fold, `fetchpriority="high"` for the LCP image. No hotlinked images, no third-party scripts on first paint.
- Add a block only when three uses justify it. Every block gets a test and a gallery screenshot.

**Admin**
- Forms are generated from Zod schemas plus hints; do not hand-build per-field forms unless a widget is missing from the map (then add the widget).
- Every mutation sends `If-Match`. Handle 412, "database waking", and network errors visibly.
- Everything keyboard-operable, including reorder.

**API**
- Handlers only parse → call a use case → map the result. No business logic in handlers.
- RFC 9457 errors; `Idempotency-Key` on publish; cursor pagination; OpenAPI generated, never hand-edited.

**Database**
- Use the conventions in 04: UUIDv7, base columns, `sort_key`, `text + CHECK` enums, FKs with explicit `ON DELETE`.
- Migrations are forward-only and **expand → migrate → contract**. No destructive migration without a snapshot and explicit owner approval.
- Parameterised queries only. No string-built SQL.

**Infrastructure**
- Everything in CDK; no console-only changes. Run `cdk diff` before every deploy and read it.
- No wildcard resources in IAM, no VPC or NAT, no public buckets, OIDC instead of access keys.
- Tag every resource: `project=folio`, `stage=<stage>`. Set log retention and budget alarms at creation.
- Deploy to **staging first**. Production changes go through the pipeline, never from a laptop.

**Integrations**
- Adapter behind a port; timeouts, retries with jitter, cache with TTL; keep last good data on failure.
- The site build never calls third parties. The unfurler keeps the SSRF guard from 03 §7.

## 5. Quality gates (must pass before reporting done)

Root scripts to create in P0 (names are fixed so every task uses the same commands):

| Script | Runs |
|---|---|
| `pnpm verify` | Everything below, in order |
| `pnpm lint` · `pnpm typecheck` | ESLint + Prettier check · `tsc` project references |
| `pnpm test` | Unit, component, integration (Testcontainers) |
| `pnpm build` | site, admin, api, infra |
| `pnpm gallery:test` | Block gallery visual + axe checks |
| `pnpm lhci` | Lighthouse CI against the built site |
| `pnpm contrast` | Token contrast check (07) |
| `pnpm db:migrate` · `pnpm db:seed` | Migrations · seed from `seed/*.yaml` |

Never weaken a gate to get a green result: no skipped tests, no lowered thresholds, no lint disables without a written reason. If a gate is wrong, fix it in its own PR with an explanation.

## 6. Git and review

- Branch `feat/…`, `fix/…`, `docs/…`; Conventional Commits; squash merge into protected `main`. Never push directly to `main`.
- PRs ≤ ~400 changed lines, using the PR template in 06 §6 (including "I can explain every changed line").
- Never commit secrets, `.env` files, state files or generated credentials. Run the secrets scan before every push.

## 7. Security rules (now)

Admin requires MFA; every non-public route has the JWT authorizer; validate all input; uploads checked by type, size and magic bytes; strict CSP and security headers; logs contain no tokens, PII or presigned URLs; dependencies vetted and audited. Items deferred to P6 are listed in 06 §9. Do not quietly pull them in, and do not quietly skip the "now" list.

## 8. Performance rules

Budgets: LCP ≤ 2.0 s, INP ≤ 200 ms, CLS ≤ 0.1, first-load JS ≤ 60 KB gzip, first load ≤ 500 KB. Measure before optimising; record before/after numbers in the PR. A new third-party script, font family or large dependency requires an ADR.

## 9. Accessibility rules

WCAG 2.2 AA. Semantic HTML first, ARIA only to fill gaps. Visible focus, skip link, reduced-motion support, 44 px targets, alt text required by schema. Colors come from tokens, and tokens are contrast-checked.

## 10. Dependencies and "current facts"

- Add a dependency only with a written reason: size, maintenance activity, license, security record. Prefer the platform and the standard library.
- **Do not trust memory for versions or APIs** (Astro, Zod, Drizzle, Hono, CDK, Cognito, Aurora Data API, Lambda runtimes). Check the current official docs, pin the version, and note it in the PR.
- If you discover a design assumption is wrong (e.g., a service limit), stop, record it in the relevant doc, and raise it. Do not code around it silently.

## 11. Working with the owner (the `info_from_you` loop)

- When a task needs information you do not have, **continue with a clearly marked placeholder** (`{{LIKE_THIS}}`) and **append a one-line bullet to `info_from_you.md`** under the right heading. Keep it brief and point-form.
- **Stop and ask first** only for decisions that are hard to undo or cost money: buying or changing the domain, creating or closing AWS resources, anything that deletes data, changing the admin's login method, publishing to production for the first time.
- Report in plain language: what changed, evidence, what is next, what you need.

## 12. Documentation duties (same PR as the code)

- Update the affected doc in `design/` or `docs/`; add or supersede an ADR for any decision.
- Keep each package's README current: what it is, how it works, why it is shaped this way.
- Add an entry to `docs/engineering-log.md` for notable work: date, built, learned, would change.
- Add or update a runbook when operational behaviour changes.

## 13. Never do this

- Disable, skip or loosen tests, lint rules, type checks or budgets to pass.
- Use `any`, `@ts-ignore`, or `eslint-disable` without a written justification.
- Hardcode URLs, keys, account IDs or regions; commit secrets.
- Add wildcard IAM permissions, public buckets, a NAT gateway, or a long-lived AWS key.
- Store video, call third-party APIs from the public site, or add a hydrated island without a registry reason.
- Change a schema without a version bump, a migration and tests.
- Run destructive commands (`cdk destroy`, bucket empties, database drops, force pushes) without explicit approval from the owner.
- Deploy to production from a local machine.
- Claim something was run, tested or verified when it was not.
- Copy large generated code you cannot explain; simplify it first.

## 14. Self-review before opening a PR

1. Does it satisfy the acceptance criteria and nothing more?
2. Is there exactly one source of truth for every shape I touched?
3. Did I follow the existing pattern, or justify the deviation in an ADR?
4. What happens on failure, timeout, empty data and hostile input?
5. Did I add or update tests for the behaviour and the regression risk?
6. Did performance, accessibility and contrast gates pass with real output?
7. Could the owner explain this change to a reviewer without me?
8. Are docs, ADRs, runbooks and `info_from_you.md` up to date?
9. Is anything unverified? Say so explicitly in the PR.

## 15. Completion report format

```
Changed:    <files/areas in one or two lines>
Evidence:   <commands run and key results: tests, a11y, Lighthouse numbers>
Docs:       <docs/ADRs updated>
Not done:   <anything deferred or unverified>
Needs you:  <items appended to info_from_you.md, if any>
```

---

## Seed for `CLAUDE.md` (paste at the repo root in P0)

```
# CLAUDE.md
Read design/00-README.md and portfolio_best_practices.md before any task.
- The design docs are the spec; change them via ADR before changing code.
- TypeScript strict; no any; Zod schemas in packages/contracts are the single source of truth.
- Respect package boundaries (contracts <- core <- db/integrations <- api; contracts <- ui <- site/admin).
- Blocks are pure; ship zero JS by default; images use processed variants only.
- Handlers are thin; business logic lives in packages/core with in-memory fakes for tests.
- DB: UUIDv7, base columns, sort_key, text+CHECK enums, expand/contract migrations.
- Infra: AWS CDK only, no VPC/NAT, no wildcard IAM, OIDC not keys, deploy to staging first.
- Run `pnpm verify` and report real output before saying done.
- Never weaken a gate; never commit secrets; never run destructive commands without approval.
- Missing info: use {{PLACEHOLDER}} and append a bullet to info_from_you.md.
```
