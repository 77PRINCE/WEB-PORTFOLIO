# 04 · Database Design

## 1. Role of the database

PostgreSQL holds the **editable source of truth** (drafts, relationships, audit). The public site never reads it. It reads the published **snapshot** in S3. Consequences: tiny data volume, low write rate, and a database that can sleep.

## 2. Engine and access

| Decision | Choice | Notes |
|---|---|---|
| Engine | PostgreSQL on **Aurora Serverless v2** | Minimum capacity **0 ACU** enables auto-pause (supported engine versions only; confirm at creation). Idle cost is mostly storage |
| Access from Lambda | **RDS Data API** (HTTPS) | No VPC, no NAT, no connection pool to manage. A paused writer resumes on the first Data API request |
| ORM/migrations | Drizzle ORM + drizzle-kit | Data API driver in production; plain `pg` driver in tests (same SQL) |
| Alternatives considered | DynamoDB (zero cold start, always-free allowances, rigid access patterns); Neon/Supabase (great DX, outside AWS); RDS PostgreSQL (always-on, needs VPC) | Revisit if resume delay hurts |

Operational notes (verify against current docs): configure the pause delay (documented range 5 min to 1 day); the Data API caps response size, so the snapshot builder reads **per collection and in pages**; handle a "database resuming" error with retry and backoff and surface it as a friendly state in the admin.

## 3. Conventions (the discipline part)

- **IDs:** UUIDv7 generated in the application (time-ordered, index-friendly).
- **Timestamps:** `created_at`, `updated_at` as `timestamptz`, set by the database/trigger.
- **Optimistic locking:** integer `version` on every editable row, incremented on update.
- **Status:** `status text check (status in ('draft','published','archived'))` on content entities. Archive instead of delete.
- **Enums as `text` + `CHECK`**, not native enums (easier to migrate).
- **Ordering:** `sort_key text collate "C"` (fractional indexing) everywhere. Reordering updates one row. **One way to order.**
- **Slugs:** `citext`, unique, URL-safe, immutable once published (changing needs an explicit redirect record).
- **JSONB** only for variable-shape data (block props, layers, link lists), always with `CHECK (jsonb_typeof(...) = ...)` and **validated by Zod at the API boundary**. Anything you filter or join on is a real column.
- **Foreign keys always declared** with explicit `ON DELETE` behaviour.
- **Tags** as `text[]` for now (no tag tables); add GIN indexes only if needed.
- **Naming:** `snake_case`, plural table names, `<table>_id` foreign keys.

Base columns on every editable entity: `id, status, featured, sort_key, version, created_at, updated_at`. Localized content tables (`profile`, `pages`, `projects`, `videos`, `certificates`, `events`, `achievements`, `posts`, `experience`, `education`) also carry `locale text not null default 'en' check (locale in ('en','fr'))` (or a `(translation_group_id, locale)` unique constraint so EN/FR siblings stay linked across `/en/` and `/fr/` routes).

## 4. Schema overview

```
profile (singleton)         social_links           tech_items ─┐
                                                              ├─< project_tech >─ projects ─< project_media >─ media
videos ──(project_id?)──► projects                certificates, events, achievements, sponsors, posts  ─► media
experience, education, testimonials ─► media

pages ─< page_blocks (props jsonb, layers jsonb)        themes (tokens jsonb, one active)
snapshots ◄─ publish_runs         site_state (live_snapshot_id)
integration_cache     contact_messages     audit_log     revisions (optional, P4)
```

## 5. Tables (essentials)

| Table | Key columns beyond the base set |
|---|---|
| `profile` | `display_name, headline, bio_md, location, avatar_media_id, resume_media_id, email_public` |
| `social_links` | `platform` (youtube, tiktok, instagram, github, stackoverflow, leetcode, kaggle, linkedin, x, email, other), `url, handle, label, visible` |
| `tech_items` | `slug, name, category` (language, framework, cloud, database, tool, practice), `icon_key, icon_media_id, url` |
| `projects` | `slug, title, summary, year, role, cover_media_id, links jsonb, sections jsonb, metrics jsonb, tags text[]` |
| `project_tech` | `project_id, tech_id, sort_key` |
| `project_media` | `project_id, media_id, caption, sort_key` (gallery) |
| `videos` | `platform` (youtube, vimeo, loom, other), `url, external_id, title, description, thumbnail_media_id, published_on, duration_s, project_id?, tags` |
| `certificates` | `title, issuer, issued_on, expires_on?, credential_id?, thumbnail_media_id, caption, link jsonb` (`{kind,label,url}`) |
| `events` | `title, kind` (talk, workshop, hackathon, meetup, conference, competition), `role, starts_on, ends_on?, location, is_online, url, summary, cover_media_id` |
| `achievements` | `title, achieved_on, category, description, url?, media_id?` |
| `sponsors` | `name, kind` (sponsor, partner, client, supporter), `logo_media_id, url, since, until?, blurb, tier?` |
| `posts` | `platform, url, posted_on, excerpt, thumbnail_media_id` (manual LinkedIn/other cards) |
| `experience` / `education` | `org, role/degree, start_on, end_on?, location, summary, bullets jsonb, tech via tags` |
| `testimonials` (post-launch) | `quote, name, role, avatar_media_id` |
| `pages` | `slug, title, description, og_media_id, in_nav, nav_label, layers jsonb` |
| `page_blocks` | `page_id, type, schema_version, props jsonb, layers jsonb, visible` |
| `themes` | `name, tokens jsonb, is_active` (partial unique index: one active) |
| `media` | `kind` (image, document), `s3_key, mime, bytes, sha256, width, height, alt_text, decorative, variants jsonb, placeholder, status` |
| `snapshots` | `content_hash (unique), schema_version, s3_prefix, created_by, note` |
| `publish_runs` | `snapshot_id, git_sha, trigger` (manual, schedule, code), `status` (queued, building, live, failed), `run_url, started_at, finished_at, error` |
| `site_state` | singleton row: `live_snapshot_id` |
| `integration_cache` | `key, payload jsonb, fetched_at, ttl_s` |
| `contact_messages` | `name, email, message, ip_hash, status, created_at` |
| `audit_log` | `actor_sub, action, entity_type, entity_id, diff jsonb, request_id, at` (append-only) |

## 6. Sample DDL (style reference)

```sql
create extension if not exists citext;

create table projects (
  id             uuid primary key,
  slug           citext      not null unique,
  title          text        not null check (char_length(title) between 1 and 120),
  summary        text        not null check (char_length(summary) <= 200),
  status         text        not null default 'draft'
                 check (status in ('draft','published','archived')),
  featured       boolean     not null default false,
  sort_key       text        not null collate "C",
  year           smallint    check (year between 2000 and 2100),
  role           text,
  cover_media_id uuid        references media(id) on delete set null,
  links          jsonb       not null default '[]' check (jsonb_typeof(links)    = 'array'),
  sections       jsonb       not null default '[]' check (jsonb_typeof(sections) = 'array'),
  metrics        jsonb       not null default '[]' check (jsonb_typeof(metrics)  = 'array'),
  tags           text[]      not null default '{}',
  version        integer     not null default 1,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index projects_status_sort_idx on projects (status, sort_key);

create table page_blocks (
  id             uuid primary key,
  page_id        uuid        not null references pages(id) on delete cascade,
  sort_key       text        not null collate "C",
  type           text        not null,
  schema_version integer     not null,
  props          jsonb       not null check (jsonb_typeof(props)  = 'object'),
  layers         jsonb       not null default '[]' check (jsonb_typeof(layers) = 'array'),
  visible        boolean     not null default true,
  version        integer     not null default 1,
  updated_at     timestamptz not null default now()
);
create index page_blocks_page_idx on page_blocks (page_id, sort_key);

create table snapshots (
  id             uuid primary key,
  content_hash   text        not null unique,
  schema_version integer     not null,
  s3_prefix      text        not null,
  created_by     text        not null,
  note           text,
  created_at     timestamptz not null default now()
);
create table site_state (
  singleton        boolean primary key default true check (singleton),
  live_snapshot_id uuid references snapshots(id),
  updated_at       timestamptz not null default now()
);
```

`projects.sections` default template: Problem · Approach · Outcome · Lessons, each `{ heading, body_md }`. You may add or remove sections per project.

## 7. Block schema evolution

`page_blocks.schema_version` plus a registry of **pure migration functions** (`v1 → v2`) in `packages/ui`. On read, props are migrated to the latest version and re-validated; the migrated shape is saved on next edit. Changing a block's schema therefore never requires a risky bulk `UPDATE`.

## 8. Migrations

- drizzle-kit generates SQL; every migration is reviewed in a pull request.
- **Forward-only, expand → migrate → contract** so deploys never break running code.
- Executed by a `db-migrate` step in CI/CD (a one-off Lambda invocation), after a manual Aurora snapshot in production.
- A migration that rewrites data ships with a test using realistic fixtures.

## 9. Seed, backups and portability

- **Seed:** `seed/*.yaml` (the templates in 08) loaded by `pnpm db:seed` through the same use cases the API uses, so seeding exercises validation too.
- **Aurora automated backups** with point-in-time restore (set retention explicitly, e.g., 7 days), deletion protection on, manual snapshot before production migrations.
- **Nightly logical export** to S3 as JSON, which is portable to any Postgres and doubles as a seed file.
- Restore drill scheduled in P6 (documented in a runbook).

## 10. Indexing and growth

Expected volume is hundreds of rows in total, so keep indexes minimal: unique `(locale, slug)` pairs, `(status, sort_key)` for lists, FK columns. Measure before adding more. Full-text search and tag tables are additive later migrations.
