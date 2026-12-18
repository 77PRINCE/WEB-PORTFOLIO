# Seed Content (`seed/portfolio.json`)

This file is the **P1 single source of truth** for the Astro public site, validated at build time against `snapshotSchema` in `packages/contracts`.

## How to swap in real images & copy

- **Portrait & Avatar:** Replace `"src": null` in `profile.heroPortrait` (`3:4`) and `profile.avatar` (`1:1`) with your optimized WebP/AVIF path in `apps/site/public/media/` (or a processed S3/CloudFront URL in P2+).
- **Project / Video / Certificate Media:** Replace `"src": null` in each entry's `cover` or `thumbnail` while keeping `aspectRatio` (`16:9` for projects/videos/events, `4:3` for certificates) and descriptive `alt` text.
- **Copy:** All `en` and `fr` strings for projects, videos, certificates, and timeline entries can be edited directly here until P2/P3 admin is live.
