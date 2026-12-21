# Runbook: Restore from backup

## Steps

- Identify restore point (Aurora snapshot / PITR) and content snapshot/export in S3.
- Restore DB to staging first; validate; then promote per approval.
- Never run destructive restore on prod without explicit owner approval + fresh snapshot.
