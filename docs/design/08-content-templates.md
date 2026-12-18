# 08 · Content Templates (edit these)

These templates are the **fields the admin will have**. Fill them in now; later they become the seed data (`seed/*.yaml`) and the shape of every admin form.

## Authoring rules

| Rule | Value |
|---|---|
| Slugs | lowercase-kebab-case, unique, never change after publishing |
| Dates | `YYYY-MM-DD` |
| Links | `https://` only |
| Summaries | ≤ 200 characters, one idea |
| Images | See 07 §8; **alt text required** (or `decorative: true`) |
| Video | Link only; never a file |
| Status | `draft` → `published` → `archived` |
| Markdown | Headings from `##`; no raw HTML |

---

## 1. Profile (one only)

```yaml
type: profile
display_name: {{Full name}}
channel_name: Tech with Princewill          # confirm exact spelling
headline: {{≤ 80 chars: what you do}}
subline: {{≤ 160 chars: for whom, what outcome}}
location: {{City, Country}}
availability: {{open to internships | freelance | not available}}   # optional badge
bio_md: |
  {{3 to 5 sentences, first person, concrete, one memorable detail}}
avatar: { file: {{path}}, alt: {{...}} }
resume: { file: {{path-to-pdf}} }           # ≤ 5 MB
public_email: {{you@domain}}
```

## 2. Social links

```yaml
type: social_links
items:
  - { platform: youtube,       label: Tech with Princewill, url: {{https://youtube.com/@...}} }
  - { platform: tiktok,        url: {{...}} }
  - { platform: instagram,     url: {{...}} }
  - { platform: github,        url: {{https://github.com/...}} }
  - { platform: stackoverflow, url: {{https://stackoverflow.com/users/...}} }
  - { platform: leetcode,      url: {{https://leetcode.com/u/...}} }
  - { platform: kaggle,        url: {{https://www.kaggle.com/...}} }
  - { platform: linkedin,      url: {{https://www.linkedin.com/in/...}} }
```

## 3. Tech stack item

```yaml
type: tech_item
slug: {{typescript}}
name: {{TypeScript}}
category: {{language | framework | cloud | database | tool | practice}}
icon: {{simple-icons key, or file}}
url: {{https://...}}                         # optional
featured: false
```

## 4. Project (the standard card)

```yaml
type: project
slug: {{kebab-case}}
title: {{≤ 120 chars}}
summary: {{≤ 200 chars: what it is and why it matters}}
status: draft
featured: false
year: {{2026}}
role: {{Solo | Frontend | Backend | Team lead | ...}}
cover: { file: {{path}}, alt: {{...}} }      # 16:9, ≥ 1280×720
tech: [{{typescript}}, {{react}}]            # slugs from tech items
links:
  - { kind: live,  label: Live demo,           url: {{https://...}} }
  - { kind: repo,  label: Source,              url: {{https://github.com/...}} }
  - { kind: video, label: Watch the build,     url: {{https://youtu.be/...}} }
sections:                                      # add, remove, reorder freely
  - { heading: Problem,  body_md: {{...}} }
  - { heading: Approach, body_md: {{...}} }
  - { heading: Outcome,  body_md: {{numbers if you have them}} }
  - { heading: Lessons,  body_md: {{...}} }
metrics:                                       # optional, up to 4
  - { label: {{Users}}, value: {{120}} }
tags: [{{web}}, {{iot}}]
```

## 5. Video (YouTube, Vimeo, Loom…)

```yaml
type: video
platform: youtube
url: {{https://youtu.be/...}}                  # paste, then use Autofill
title: {{...}}                                 # autofilled, editable
description: {{≤ 200 chars}}
thumbnail: { file: {{path or "auto"}}, alt: {{...}} }
published_on: {{YYYY-MM-DD}}
project: {{project-slug or empty}}
tags: [{{tutorial}}]
featured: false
```

## 6. Certificate

```yaml
type: certificate
title: {{Certificate name}}
issuer: {{Organisation}}
issued_on: {{YYYY-MM-DD}}
expires_on: {{YYYY-MM-DD or empty}}
credential_id: {{optional}}
thumbnail: { file: {{path}}, alt: {{Certificate of ... issued by ...}} }   # large, shown uncropped
caption: {{≤ 200 chars: what it proves}}
link: { kind: {{credential | linkedin | other}}, label: {{View credential}}, url: {{https://...}} }
featured: false
```

## 7. Event

```yaml
type: event
title: {{...}}
kind: {{talk | workshop | hackathon | meetup | conference | competition}}
role: {{attendee | speaker | organizer | judge | winner | participant}}
starts_on: {{YYYY-MM-DD}}
ends_on: {{YYYY-MM-DD or empty}}
location: {{City}}   # or leave empty and set is_online
is_online: false
url: {{https://...}}
summary: {{≤ 200 chars}}
cover: { file: {{path}}, alt: {{...}} }
```

## 8. Achievement

```yaml
type: achievement
title: {{...}}
achieved_on: {{YYYY-MM-DD}}
category: {{award | milestone | publication | competition | other}}
description: {{≤ 200 chars}}
url: {{optional}}
image: { file: {{optional}}, alt: {{...}} }
```

## 9. Sponsor / partner / client

```yaml
type: sponsor
name: {{...}}
kind: {{sponsor | partner | client | supporter}}
logo: { file: {{svg or transparent png}}, alt: {{Name logo}} }
url: {{https://...}}
since: {{YYYY-MM}}
until: {{YYYY-MM or empty}}
blurb: {{≤ 160 chars: what they support or what you did together}}
tier: {{optional}}
```

## 10. Recent post (LinkedIn or other, entered manually)

```yaml
type: post
platform: {{linkedin | x | tiktok | instagram | other}}
url: {{https://...}}                           # use Autofill; edit as needed
posted_on: {{YYYY-MM-DD}}
excerpt: {{≤ 200 chars}}
thumbnail: { file: {{path}}, alt: {{...}} }
featured: false
```

## 11. Experience and education

```yaml
type: experience
org: {{...}}
role: {{...}}
start_on: {{YYYY-MM}}
end_on: {{YYYY-MM or empty for present}}
location: {{...}}
summary: {{≤ 200 chars}}
bullets:                                       # start with a verb, include a number where honest
  - {{Built ... which ...}}
tags: [{{typescript}}]
---
type: education
org: {{School}}
degree: {{BEng/BSc Software Engineering}}
start_on: {{YYYY-MM}}
end_on: {{YYYY-MM or "expected 2028-06"}}
summary: {{optional}}
```

## 12. Testimonial (optional, added after launch)

```yaml
type: testimonial
quote: {{≤ 240 chars, with the person's permission}}
name: {{...}}
role: {{...}}
avatar: { file: {{optional}}, alt: {{...}} }
```

## 13. Page and blocks (home example)

```yaml
type: page
slug: home
title: {{Page title}}
description: {{≤ 160 chars for search and sharing}}
in_nav: false
blocks:
  - { type: hero,            props: { headline_from: profile, ctas: [{label: {{See my work}}, href: /projects}, {label: {{Watch on YouTube}}, href: {{...}}}] } }
  - { type: collection-grid, props: { heading: Selected work, collection: projects, source: featured, limit: 6, columns: "3" } }
  - { type: video-spotlight, props: { heading: Latest from Tech with Princewill, video: latest } }
  - { type: tech-stack,      props: { heading: Stack, group_by: category } }
  - { type: collection-grid, props: { heading: Certifications, collection: certificates, source: featured, limit: 3, columns: "3" } }
  - { type: timeline,        props: { heading: Path, include: [experience, education], limit: 5 } }
  - { type: collection-grid, props: { heading: Events and wins, collection: events, source: latest, limit: 3, columns: "3" } }
  - { type: logo-wall,       props: { heading: Partners and sponsors, kinds: [sponsor, partner] } }
  - { type: collection-grid, props: { heading: Recent posts, collection: posts, source: latest, limit: 3, columns: "3" } }
  - { type: cta,             props: { heading: Let's talk, text: {{...}}, button: {label: Contact, href: /contact} } }
```

## 14. Layer (decoration on a block or page)

```yaml
layers:
  - { kind: glow,  x: 78, y: 12, size: lg, color: accent,  opacity: 35, blend: screen, blur: lg,   depth: behind, motion: float, hideOnMobile: false }
  - { kind: grid,  x: 50, y: 50, size: cover, color: border, opacity: 20, blend: normal, blur: none, depth: behind, motion: none,  hideOnMobile: true  }
```

## 15. Theme choice

```yaml
type: theme
palette: {{A-signal | B-ember | C-paper | custom}}
default_mode: {{dark | light | system}}
font_pair: {{space-grotesk+inter | sora+inter | geist+geist}}
radius: {{sm | md | lg}}
motion: {{none | subtle | expressive}}
```

---

## Minimum viable content for launch

- 1 profile + avatar + résumé PDF · all social links
- 3 to 6 projects (each with cover, 4 sections, links)
- Your 3 best YouTube videos
- 3 certificates (thumbnail + link each)
- Tech stack (10 to 20 items)
- Experience/education entries
- Optional: 2 to 3 events, 2 to 3 achievements, partners, 2 recent posts
