# Runbook: Database not resuming (Aurora Serverless v2)

## Symptoms

- Admin/API errors on DB access after pause.

## Checks

- Aurora cluster status/capacity, Data API enabled, Secrets Manager credentials.
- CloudWatch alarms/logs for Data API/cluster resume failures.

## Mitigation

- Retry with backoff (API); show "Waking database…" in admin. Adjust pause/min ACU only with approval.
- Public site remains unaffected (static).
