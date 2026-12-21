# Runbook: Revoke admin session / lost MFA device

## Steps

- Disable/revoke Cognito sessions and rotate/reset MFA per Cognito admin controls.
- Confirm self-signup remains off and only admin group/user exists.
- Audit recent admin/API actions via CloudWatch logs.
