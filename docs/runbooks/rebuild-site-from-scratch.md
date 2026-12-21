# Runbook: Rebuild site from scratch

## Steps

- Use `snapshots/live.json` (or chosen snapshot id) + git SHA.
- Run site build in CI, sync to S3 site bucket, invalidate CloudFront `/*`.
- Verify key routes, locale alternates, and media URLs.
