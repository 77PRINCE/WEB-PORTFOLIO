# @folio/infra (P0 skeleton)

AWS CDK (TypeScript) infrastructure skeleton. **No resources created by this commit.**

## Stacks

- `FolioSite-<stage>`: private S3 site bucket + CloudFront (OAC). Staging/prod by context.
- `FolioCiOidc`: GitHub Actions OIDC provider + scoped deploy role (no long-lived keys).

## Safety

- Run `cdk diff` before any deploy. Deploy to **staging first**.
- No VPC/NAT, no public buckets, no wildcard IAM resources beyond scoped CDK bootstrap roles (tighten after first deploy).
- Do not create/modify AWS resources without explicit owner approval.

## Commands (after deps installed)

```bash
pnpm -C infra install
pnpm -C infra build
pnpm -C infra exec cdk synth -c stage=staging
pnpm -C infra exec cdk diff -c stage=staging
```
