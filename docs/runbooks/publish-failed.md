# Runbook: Publish failed

## Symptoms

- Admin publish status shows failed; `builds/<snapshotId>.json` missing or error.

## Checks

- GitHub Actions `deploy-site` logs (fetch/validate/build/sync/invalidation).
- Snapshot exists in S3 `snapshots/<contentHash>/` and passes schema validation.
- CloudFront invalidation status.

## Recovery

- Fix cause, re-run publish for same snapshot (idempotent). Previous site remains live.
