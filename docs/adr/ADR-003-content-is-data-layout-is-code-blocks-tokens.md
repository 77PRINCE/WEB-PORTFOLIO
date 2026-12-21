# ADR-003 · Content is data, layout is code (blocks + tokens)

Status: accepted

## Context

Owner must edit content/layout parameters without editing code while preserving design quality.

## Decision

Use a closed block registry with Zod props, constrained design tokens, and reserved media slots. Editors change data; code changes components.

## Consequences

Good: safe editing, consistent UI, predictable performance. Bad: less arbitrary freedom. Harder: one-off experimental layouts.

## Alternatives

Free-form WYSIWYG/page builder; rejected due to breakage/performance risk.

## Revisit if

A real need for arbitrary page layouts appears and constraints block it.
