# 03 · Back-End Design

## 1. Shape

A **modular monolith** deployed as one API Lambda, plus two small event-driven Lambdas. Inside, a hexagonal structure keeps business rules free of AWS and framework details.

```
 HTTP (Hono routes, Zod validation, auth context)       apps/api
      │
 Use cases (application services)                       packages/core
      │  depend only on ports (interfaces)
 Ports: ContentRepo · MediaStore · SnapshotStore · Publisher · Clock · Unfurler · Mailer
      │
 Adapters: Drizzle/Data API · S3 · GitHub dispatch · SES · fetch-based integrations
                                                        packages/db, packages/integrations
```

Language: TypeScript on **Node.js 24** (Lambda `nodejs24.x`, arm64). Python is a fair alternative if you are much stronger in it, at the cost of duplicating schemas (see ADR-001).

## 2. Modules

| Module | Responsibility |
|---|---|
| `content` | CRUD, ordering, status, relationships for all collections |
| `pages` | Pages, blocks, layers, block-schema migrations |
| `theme` | Token sets, contrast validation, activation |
| `media` | Presign, confirm, metadata, usage tracking, safe delete |
| `publish` | Validate → snapshot → dispatch build → track status → rollback |
| `integrations` | Unfurl (link autofill), YouTube, GitHub, Stack Exchange, cache |
| `contact` | Public form intake, anti-spam, notification |
| `audit` | Append-only action log |

## 3. API conventions

- REST, JSON, versioned `/v1`. **OpenAPI is generated from the Zod schemas** (single source of truth); the admin uses a typed client generated from it.
- Resource-oriented, plural nouns; cursor pagination (`?limit=&cursor=`); filtering via query params.
- **Errors:** RFC 9457 `application/problem+json` with a stable `code`, `detail`, `requestId`.
- **Optimistic concurrency:** `ETag` = row `version`; `PUT/PATCH` require `If-Match` (412 on mismatch).
- **Idempotency:** `Idempotency-Key` on `POST /v1/publish` and media confirm.
- **Validation at the boundary only:** parse once with Zod; inside `core` types are trusted.
- Consistent HTTP semantics (201 + `Location`, 204 on delete, 409 for conflicts, 422 for domain validation).

### Endpoint map

| Group | Endpoints |
|---|---|
| Identity | `GET /v1/me` |
| Collections | `GET/POST /v1/{collection}` · `GET/PATCH/DELETE /v1/{collection}/{id}` · `POST /v1/{collection}/reorder` (`projects`, `videos`, `certificates`, `events`, `achievements`, `sponsors`, `posts`, `tech`, `experience`, `education`, `social-links`; `testimonials` post-launch) |
| Pages | `GET/POST /v1/pages` · `PATCH /v1/pages/{id}` · `PUT /v1/pages/{id}/blocks` (ordered list) |
| Theme | `GET /v1/theme` · `PUT /v1/theme` (rejects failing contrast) · `POST /v1/theme/preview` |
| Media | `POST /v1/media/presign` · `POST /v1/media/{id}/confirm` · `GET/PATCH/DELETE /v1/media/{id}` |
| Autofill | `GET /v1/unfurl?url=` |
| Publish | `GET /v1/publish/status` · `POST /v1/publish` · `GET /v1/publish/{id}` · `GET /v1/snapshots` · `POST /v1/snapshots/{id}/rollback` |
| Audit | `GET /v1/audit` |
| Public | `POST /public/contact` (only unauthenticated write) |

## 4. Authentication and authorisation

- **Cognito user pool** (Essentials tier), self-sign-up disabled, one user in group `admin`, **MFA required** (TOTP) with passkeys allowed.
- **API Gateway HTTP API JWT authorizer** validates issuer and audience on every `/v1/*` call before Lambda runs. The Lambda also asserts group `admin` (defence in depth).
- No sessions or cookies on the API, hence no CSRF surface.
- Public route `/public/contact` is throttled and requires a CAPTCHA token (Cloudflare Turnstile or hCaptcha).

## 5. Publish pipeline (the core of the design)

1. **Pre-flight:** load all published entities and pages; validate cross-references (no dangling media, project→tech links resolve, slugs unique, required alt text present, theme passes contrast).
2. **Build snapshot:** produce a manifest plus per-collection JSON files; compute `contentHash` over canonical JSON. If the hash equals the live snapshot, return "nothing to publish".
3. **Persist:** upload to `s3://snapshots/<contentHash>/…` (immutable, versioned bucket); insert `snapshots` and `publish_runs` rows (`queued`).
4. **Dispatch:** call GitHub `workflow_dispatch` on `deploy-site` with `snapshotId` (token from Secrets Manager).
5. **Track:** the workflow writes `builds/<snapshotId>.json` (`building` → `live` | `failed`, with run URL) and `snapshots/live.json`. `GET /v1/publish/{id}` reads that status and reconciles `publish_runs`.
6. **Rollback:** publish an older snapshot id; builds are deterministic, so the same snapshot and git SHA give the same site.

Failure modes: invalid content → blocked at step 1 with a readable report; dispatch error → run marked `failed`, nothing live changes; build failure → previous site stays live; double-click → idempotency key returns the same run.

Snapshot layout (schema in `packages/contracts`): `manifest.json` (schemaVersion, generatedAt, contentHash, file list) · `profile.json` · `theme.json` · `pages.json` · `collections/<type>.json` · `media.json` (id → variants, dimensions, alt). Content-addressed files, so unchanged parts are naturally deduplicated.

## 6. Media pipeline

1. `POST /v1/media/presign` → returns a presigned `PUT` with enforced content-type and max size (e.g., 8 MB images, 5 MB PDFs).
2. Browser uploads to `uploads/` prefix; `confirm` creates the `media` row (`processing`).
3. S3 event → `media-processor`: verify **magic bytes** (not just the extension), strip EXIF/GPS, auto-orient, resize to fixed widths (e.g., 320/640/960/1280/1920), emit AVIF + WebP + a fallback, compute width/height and a tiny blur placeholder, write to `media/<hash>/…`, update the row to `ready`.
4. Originals are retained for re-processing. Variant keys are content-hashed → CloudFront can cache them for a year.
5. Delete is blocked while a media item is referenced (usage query), unless forced.

## 7. Integrations (APIs I suggest)

| Source | Official API? | What we use it for | Approach |
|---|---|---|---|
| YouTube oEmbed | Yes, no key | Title and thumbnail from a pasted video URL | Autofill in admin |
| YouTube Data API v3 | Yes, API key, quota-limited | Channel stats, latest uploads, durations | Scheduled refresh into `integration_cache` |
| GitHub REST/GraphQL | Yes, token | Repo metadata, languages, pinned repos, contribution counts | Autofill + scheduled refresh |
| Stack Exchange API | Yes, public | Reputation and badges | Scheduled refresh |
| LeetCode | No official public API | Profile link; stats typed manually | Link-out only (no scraping) |
| Kaggle | API aimed at CLI/token use | Profile link; numbers typed manually | Link-out only |
| LinkedIn | No practical public API for personal posts | "Recent post" cards | Manual card: URL + uploaded thumbnail + excerpt |
| TikTok / Instagram | Embeds are heavy and tracking-prone | Icons linking to profiles | Link-out only |
| Open Graph unfurl (any URL) | n/a | Autofill title, description, image for events, posts, sponsors | Server-side fetch with SSRF guard |
| Amazon SES | Yes | Contact-form email to you (sandbox is enough when sending only to your verified address) | Adapter behind `Mailer` port |

**Rules for every integration:** adapter behind a port; timeouts and retries with jitter; results cached in `integration_cache` with TTL; the **site build never calls third parties** (it reads cached data in the snapshot); a failed refresh keeps the last good data.

**Unfurl SSRF guard:** `https`/`http` only; resolve DNS and block private, loopback and link-local ranges (including after redirects); cap redirects, response size and time; only parse HTML metadata; fetched images go through the media pipeline, not straight to the page.

## 8. Scheduled and event-driven work

| Trigger | Function | Job |
|---|---|---|
| EventBridge Scheduler, weekly | `api` (scheduler event, no HTTP route) | Refresh integrations; publish only if the hash changed |
| EventBridge Scheduler, nightly | `api` (scheduler event, no HTTP route) | Logical content export (JSON) to S3 as a portable backup |

The `api` handler dispatches non-HTTP events (`{ source: "scheduler", job: "refresh" | "export" }`) straight to the matching use case, so these jobs are not reachable from the internet.
| S3 `ObjectCreated` on `uploads/` | `media-processor` | Image processing |

## 9. Observability

- **Powertools for AWS Lambda (TypeScript):** structured JSON logs with `requestId`, `userSub`, `route`; custom metrics (publish duration, build duration, unfurl failures); tracing on.
- Alarms (SNS email): API 5xx rate, Lambda errors/throttles, publish failure, media-processing failure, DB resume failures.
- Never log tokens, email bodies or presigned URLs.

## 10. Performance notes for Lambda

Bundle with esbuild, tree-shake, arm64; initialise clients outside the handler; keep the API bundle small (avoid heavy libraries; `sharp` lives only in `media-processor`); set memory by measurement, not guess; reserved concurrency as a cost and blast-radius cap.

## 11. Security baseline (now) vs later

Now: Cognito MFA, JWT authorizer, Zod validation at every boundary, parameterised SQL only, least-privilege IAM, no public buckets, strict CORS (same-origin via CloudFront), secrets in Secrets Manager/SSM, dependency audit in CI, SSRF guard, upload constraints. Later (roadmap in 06): WAF, threat model, audit-log alerting, restore drills, SBOM, penetration checklist.

## 12. Testing

| Level | Approach |
|---|---|
| Unit | `core` use cases with in-memory fakes of every port (target ≥ 90% coverage) |
| Contract | Generated OpenAPI vs implemented routes; response-shape tests |
| Integration | Repositories against real PostgreSQL in Testcontainers; one smoke test through the Data API in staging |
| Pipeline | Snapshot builder with fixtures: determinism (same input → same hash), validation failures |
| E2E | Playwright against staging (see 02) |
