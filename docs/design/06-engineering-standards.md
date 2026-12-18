# 06 · Engineering Standards

**Discipline = written rules + automated enforcement.** A rule that no tool checks is only a suggestion, so each rule below names its enforcer.

## 1. Tooling

| Concern | Tool |
|---|---|
| Package manager / tasks | pnpm workspaces + Turborepo |
| Language | TypeScript `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, project references |
| Lint / format | ESLint (flat config: typescript-eslint, jsx-a11y, import boundaries) + Prettier |
| Boundaries | ESLint boundaries rule or dependency-cruiser (see 01 §7) |
| Tests | Vitest, Testing Library, Playwright, axe-core, Testcontainers |
| Quality gates | Lighthouse CI, bundle-size check, token-contrast script, `cdk-nag`, gitleaks, `pnpm audit` |
| Hooks | lefthook or Husky: format + lint staged files; commitlint |
| Dependency updates | Renovate or Dependabot with a weekly grouped PR |

## 2. Conventions (one way to do each thing)

| Topic | Rule |
|---|---|
| Files and folders | `kebab-case`; React component files `PascalCase.tsx`; one primary export per file; no default exports except where a framework requires them |
| Types and schemas | Schema `fooSchema`, inferred type `Foo`; types are inferred from schemas, never duplicated by hand |
| `any` | Banned. Use `unknown` and parse |
| Boundaries | Parse at the edge with Zod; inside `core` data is trusted |
| Errors | Typed `DomainError` with a stable `code`; adapters translate vendor errors; one place maps errors to HTTP problem responses |
| Config | Environment validated at startup with Zod; fail fast; no `process.env` reads outside `env.ts` |
| Time | Store UTC (`timestamptz`), ISO 8601 at boundaries, format only at the UI |
| Ordering | `sort_key` fractional indexing everywhere (04) |
| Comments | Explain **why**, link the ADR; never narrate the obvious |
| Imports | Cross-package imports go through the package entry point (no deep imports) |
| Logging | Structured JSON only; fields `requestId`, `route`, `userSub`; no PII, tokens or presigned URLs |
| Naming in DB/API | `snake_case` in SQL, `camelCase` in JSON, plural resources |

## 3. Architecture rules (enforced by lint)

- `contracts` imports nothing in the repo. `core` imports only `contracts`.
- `ui`, `site`, `admin` never import `core`, `db` or `integrations`.
- Blocks in `ui` are pure: no data fetching, no `window` access at module scope, no server-only code.
- `apps/api` handlers contain no business logic; they parse, call a use case, and map the result.

## 4. Testing strategy

| Level | Scope | Threshold |
|---|---|---|
| Unit | `core` use cases with in-memory fakes; schema migrations; token compiler | ≥ 90% lines, ≥ 80% branches in `core` |
| Component | Every block, valid and edge props | Each block has a test and a gallery screenshot |
| Integration | Repositories on real PostgreSQL; publish pipeline on fixtures | All repositories covered |
| Contract | OpenAPI vs implementation; breaking-change diff | No unreviewed breaking changes |
| E2E | Admin edit → publish → site shows it (staging) | Core journeys only |
| Non-functional | Lighthouse, axe, bundle size, contrast | See §5 |

Rules: tests are deterministic; a flaky test is quarantined within 24 hours and fixed within a week; bugs get a regression test first.

## 5. CI gates (a pull request cannot merge unless all pass)

1. Format + lint
2. Typecheck
3. Unit + component tests
4. Integration tests
5. Build (site, admin, api, infra)
6. axe: zero violations on the block gallery and key pages
7. Lighthouse CI (mobile): performance ≥ 90 (target 95), accessibility ≥ 95
8. Bundle-size budget (JS ≤ 60 KB gzip first load)
9. Token contrast check (all text and UI pairs meet WCAG AA)
10. `pnpm audit` (no high or critical), gitleaks, license check
11. `cdk-nag` + `cdk diff` posted to the PR
12. OpenAPI breaking-change diff; broken-link check on the built site

## 6. Git workflow

- Trunk-based: protected `main`, short-lived branches (`feat/…`, `fix/…`, `docs/…`), squash merge.
- Conventional Commits (`feat(api): …`) enforced by commitlint; changelog generated from them.
- Pull requests are small (guideline ≤ 400 changed lines) and always reviewed by you with the checklist below, even though you are the only author.

**PR template**

```
## What and why
## ADR / issue
## Evidence   (tests added · screenshots · perf/a11y impact)
## Checklist
- [ ] I can explain every changed line, including generated code
- [ ] No secrets, tokens or personal data
- [ ] Docs / ADR updated
- [ ] Migrations are expand → migrate → contract safe
- [ ] New dependency justified (size, maintenance, license)
```

## 7. ADR template (`docs/adr/NNN-title.md`)

```
# NNN · Title
Status: proposed | accepted | superseded by NNN
Context:      what forces are at play
Decision:     what we chose, in one paragraph
Consequences: good, bad, what becomes harder
Alternatives: what we rejected and why
Revisit if:   the concrete trigger that reopens this decision
```

The 14 decisions in 01 become ADR-001 to ADR-014 in P0.

## 8. Dependency policy

Prefer the platform and the standard library; add a dependency only with a written reason (size, maintenance activity, license, security record). Pin versions through the lockfile; review every major upgrade in its own PR. Run **Node.js 24 LTS** locally and in Lambda so that environments match.

## 9. Security baseline

**Now (the admin exists from day one)**

| Control | Enforcer |
|---|---|
| MFA + passkey on the admin; self-signup off | Cognito config + CDK test |
| JWT authorizer on every non-public route | API Gateway + integration test |
| Validation at every boundary; parameterised SQL only | Zod + Drizzle + lint |
| Least-privilege IAM, no wildcards on resources | `cdk-nag` |
| No public buckets; TLS-only; OAC | `cdk-nag` + bucket policy tests |
| Upload constraints (type, size, magic bytes) and SSRF guard | Unit tests |
| CSP, HSTS and friends | CloudFront policy + header test |
| No long-lived AWS keys (OIDC); secrets in Secrets Manager/SSM | gitleaks + review |
| Budget and error alarms | CDK |

**Later (P6, as you indicated this comes after the core)**

Threat model (STRIDE) for the publish pipeline and the unfurler · WAF with managed rules and rate limits · GuardDuty and Security Hub · restore drill · SBOM and build provenance · OWASP ASVS level 1 walk-through · privacy page and retention policy for contact messages · incident-response runbook.

## 10. Definitions

**Definition of Ready:** acceptance criteria written; affected ADR identified; content/schema impact noted.
**Definition of Done:** all gates green; docs updated; runbook touched if behaviour changed; deployed to staging; you can explain it.

## 11. AI-assisted development protocol

Building with AI is fine; shipping what you do not understand is not. The operating rules for the AI that writes the code are in `portfolio_best_practices.md`.

1. **Spec first:** an issue or ADR with acceptance criteria before any generation.
2. **Tests first** for `core` logic (red → green).
3. **Small increments;** read every diff; run all gates locally.
4. **Never** paste secrets into prompts, accept unvetted dependencies, or skip tests because "the AI wrote it".
5. **Explain-it test:** for each package, a short README ("what it is, how it works, why it is shaped this way") that you can defend in an interview.
6. **Engineering log:** `docs/engineering-log.md`, with date, what was built, what you learned, what you would change.

## 12. Show the discipline publicly

The `/engineering` page of the site summarises the architecture, links the ADRs and the CI gates, and shows the performance and accessibility scores of the live site. It is both documentation and part of the personal brand.
