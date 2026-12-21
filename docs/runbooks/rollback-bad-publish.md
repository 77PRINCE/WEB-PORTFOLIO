# Runbook: Roll back a bad publish

## Action

- Re-publish a previous known-good snapshot id (no rebuild from draft).
- Confirm `snapshots/live.json` points to selected snapshot and site invalidation completed.

## Verify

- Public site serves expected build; admin shows live snapshot id.
