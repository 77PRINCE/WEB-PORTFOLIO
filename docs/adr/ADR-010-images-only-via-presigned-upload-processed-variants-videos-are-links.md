# ADR-010 · Images only via presigned upload + processed variants; videos are links

Status: accepted

## Context

Media must be safe, performant, and cheap; video hosting is costly/complex.

## Decision

Upload images/PDFs via presigned S3 PUT; process with Lambda (magic-bytes, EXIF strip, resize, AVIF/WebP). Videos are external links + thumbnails only.

## Consequences

Good: low cost/perf, safe media pipeline. Bad: no native video hosting. Harder: on-platform video features.

## Alternatives

Store/serve video files; rejected due to cost/complexity.

## Revisit if

Never (unless product scope fundamentally changes).
