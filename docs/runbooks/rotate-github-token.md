# Runbook: Rotate GitHub dispatch token

## Steps

- Create new fine-grained token (single repo, Actions: write) or GitHub App credential.
- Update Secrets Manager secret value.
- Verify dispatch/publish workflow; revoke old token.
