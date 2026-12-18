# 05 · AWS Infrastructure

## 1. Principles

- **Serverless and static first:** nothing runs when nobody is using it.
- **No VPC, no NAT gateway.** The Data API and presigned S3 make them unnecessary, and a forgotten NAT gateway is a classic surprise bill.
- **Least privilege by construction:** one IAM role per function and per pipeline job, scoped to ARNs and prefixes.
- **Everything as code** (AWS CDK, TypeScript). No console-only changes.
- **Cost is a feature:** budgets, log retention, concurrency caps, a DB capacity ceiling.

## 2. Account and region

| Item | Proposal | Reason |
|---|---|---|
| Account | One standalone account for now | Joining AWS Organizations **expires Free Tier credits immediately** on Free-plan accounts |
| Region (API, DB, buckets) | `eu-west-1` unless you tell me otherwise | Broad service coverage; visitors are served by CloudFront edges anyway. Confirm in `info_from_you.md` |
| CloudFront certificate | ACM in `us-east-1` | CloudFront requirement |
| Stages | `prod` plus a disposable `staging` | Test migrations and the publish pipeline safely |
| Free Tier reality | New accounts get credits and a Free plan that ends at 6 months or when credits run out, after which the account closes unless upgraded | Plan to be on the Paid plan for production |

## 3. Service map

| Layer | Service | Notes |
|---|---|---|
| DNS | Route 53 (or your registrar's DNS) | Apex + `admin.` |
| TLS | ACM | Public certs, auto-renew |
| CDN | CloudFront (2 distributions) | Site + media; admin + API |
| Static hosting | S3 (4 buckets) | `site`, `admin`, `media`, `snapshots`, all private, Origin Access Control |
| API | API Gateway HTTP API + Lambda (Hono) | JWT authorizer, throttling, access logs |
| Event Lambdas | `media-processor`, scheduled jobs | arm64, Node.js 24 |
| Database | Aurora Serverless v2 PostgreSQL | 0 ACU minimum, Data API on, capped max ACU |
| Auth | Cognito user pool (Essentials) | MFA + passkeys, managed login |
| Mail | SES | Sandbox is enough for mail to your verified address |
| Scheduling | EventBridge Scheduler | Weekly refresh, nightly export |
| Secrets/config | Secrets Manager (DB credentials, GitHub token), SSM Parameter Store (config) | |
| Observability | CloudWatch Logs/Metrics/Alarms, SNS email | Plus an external uptime probe |
| Cost control | AWS Budgets, Cost Anomaly Detection | |

## 4. Buckets

| Bucket | Contents | Rules |
|---|---|---|
| `site` | Built static site | Versioned; written only by the deploy role |
| `admin` | Admin SPA build | Written only by the deploy role |
| `media` | `uploads/` (originals), `media/` (variants) | Browser can `PUT` to `uploads/` via presigned URL only; lifecycle aborts incomplete multipart uploads after 7 days |
| `snapshots` | `snapshots/<hash>/…`, `builds/…`, `live.json`, `exports/…` | Versioned; Block Public Access; write by API and deploy roles |

All buckets: Block Public Access on, SSE enabled, TLS-only bucket policy, access only through CloudFront OAC or IAM.

## 5. CloudFront

**Public distribution (`example.com`)**

| Path | Origin | Cache | Notes |
|---|---|---|---|
| `/_astro/*` (hashed assets) | S3 `site` | 1 year, immutable | |
| `/media/*` | S3 `media` | 1 year, immutable | Content-hashed keys |
| `/` and pages | S3 `site` | Short TTL (minutes) + invalidate on every deploy | One `/*` invalidation per deploy |
| `/api/public/*` | API Gateway | Caching disabled | Throttled; CAPTCHA required |

**Admin distribution (`admin.example.com`)**

| Path | Origin | Cache | Notes |
|---|---|---|---|
| `/*` | S3 `admin` | Hashed assets long; `index.html` short | SPA fallback to `index.html` |
| `/api/*` | API Gateway | Disabled | Forward `Authorization`; same origin, so **no CORS** |

**Response-headers policy (both):** HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, a strict CSP (site: no third-party scripts; admin: allow only Cognito and its own API), `frame-ancestors 'none'` for admin. Compression on (Brotli + gzip); HTTP/2 and HTTP/3.

## 6. Compute

| Function | Trigger | Memory/timeout (start) | Role highlights |
|---|---|---|---|
| `api` | API Gateway | 512 MB / 15 s | Data API `ExecuteStatement` on one cluster ARN; read/write `snapshots`; presign `media`; read two secrets; `ses:SendEmail` from one identity |
| `media-processor` | S3 event | 1024 MB / 60 s | Read `media/uploads/*`, write `media/media/*` |
| Schedules | EventBridge Scheduler | n/a | Invoke the `api` function directly with a scoped role (no HTTP route) |

Tune memory by measurement. Set **reserved concurrency** on each function as a cost and blast-radius cap.

## 7. Database, auth and secrets

- **Aurora Serverless v2:** min 0 ACU, small max ACU, Data API enabled, credentials in Secrets Manager, encryption at rest, deletion protection, backup retention set explicitly, no public access.
- **Cognito:** self-signup off, one user in group `admin`, MFA required, passkeys enabled, app client with PKCE and no secret, exact callback and logout URLs, short access-token lifetime.
- **GitHub token for dispatch:** fine-grained, single repository, `actions: write` only, stored in Secrets Manager (a GitHub App is the upgrade path).

## 8. CI/CD (GitHub Actions + OIDC)

| Workflow | Trigger | Steps |
|---|---|---|
| `ci` | Pull request | install → lint → typecheck → unit → integration (Testcontainers) → build → Lighthouse CI + axe → bundle-size and contrast gates → `cdk diff` as a PR comment |
| `deploy-infra` | Merge to `main` | `cdk deploy` (staging → manual approval → prod) → migrate DB (snapshot first in prod) → deploy `api` and `admin` |
| `deploy-site` | `workflow_dispatch` (from API) or code merge | fetch snapshot (code merges use `live.json`) → validate → build → sync to `site` → CloudFront invalidation → write `builds/<id>.json` and `live.json` |

The workflow assumes an AWS role through **OIDC**, trusted only for this repository and `main` (and the `staging` environment); there are no long-lived AWS keys anywhere.

## 9. IAM matrix (summary)

| Principal | May | May not |
|---|---|---|
| `api` role | Its cluster via Data API; `snapshots` read/write; sign `media` uploads; two secrets; SES from one identity | Anything else; no `*` resources |
| `media-processor` role | Read `uploads/`, write `media/` | Touch other buckets |
| GitHub deploy role | Sync `site`/`admin`, invalidate CloudFront, read `snapshots`, write `builds/*` and `live.json`, assume CDK roles | Read the database, read secrets |
| Visitors | Public CloudFront URLs | Anything direct to S3 |

## 10. Observability and alarms

CloudWatch logs with 30-day retention; alarms to SNS email for API 5xx rate, Lambda errors/throttles, publish failures, media-processing failures and DB resume failures. An **external uptime probe** hits `/` and `/contact` every few minutes (independent of AWS). Optional CloudWatch RUM or a privacy-first analytics tool for real-user Core Web Vitals.

## 11. Availability and recovery

| Scenario | Outcome |
|---|---|
| Database paused or down | Public site unaffected; admin shows "waking" or an error |
| API down | Public site unaffected; contact form degrades to a `mailto:` fallback |
| Bad publish | Build fails or you roll back to an earlier snapshot |
| Bucket or object deleted | Versioning restores; the site can be rebuilt from `snapshots` + git |
| Region-level outage | Later option: S3 cross-region replica + CloudFront origin failover (not v1) |

## 12. Cost guardrails (I have not priced this; run the AWS Pricing Calculator before committing)

- AWS Budgets at 50% / 80% / 100% of a monthly cap you choose; Cost Anomaly Detection on.
- No NAT gateway, no VPC endpoints, no provisioned capacity, no always-on compute.
- Aurora max ACU capped; short pause delay unless the resume wait bothers you.
- Log retention 30 days; lifecycle rules on `uploads/` multipart and old `exports/`.
- What will likely cost something even when idle: Aurora storage, Route 53 hosted zone, Secrets Manager secrets, any non-free CloudWatch usage. Everything else should sit inside free allowances or cents. Verify with the calculator.

## 13. IaC layout (AWS CDK)

```
infra/
  bin/folio.ts
  lib/
    dns-stack.ts           # hosted zone, certificates
    data-stack.ts          # Aurora, secrets, backups
    auth-stack.ts          # Cognito
    media-stack.ts         # media + snapshots buckets, processor
    api-stack.ts           # Lambda, HTTP API, authorizer, schedules
    site-stack.ts          # site bucket + public distribution
    admin-stack.ts         # admin bucket + admin distribution
    observability-stack.ts # alarms, budgets, dashboards
    ci-stack.ts            # GitHub OIDC provider and roles
  test/                    # snapshot tests + cdk-nag compliance checks
```

`cdk-nag` runs in CI so insecure defaults fail the build.

## 14. Scaling triggers

| Signal | Action |
|---|---|
| Build time > 5 min | Optimise image handling, split snapshot builds; consider ADR-005 switch to on-demand revalidation |
| Admin resume wait annoying | Lengthen pause delay or set min ACU above 0 |
| Cache-hit ratio < 90% | Review TTLs, query strings, cookies on the public distribution |
| Contact-form abuse | Tighten throttling; add WAF rate rule |
| Content > a few MB of JSON | Chunk snapshot files; paginate in the builder |
| Need a second language | Add `locale` dimension (04) and per-locale routes |

## 15. Runbooks to write in P0 to P3

Publish failed · Roll back a bad publish · Database not resuming · Rotate the GitHub token · Restore from backup · Rebuild the site from scratch · Revoke the admin session / lost MFA device.
