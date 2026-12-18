import type { CollectionKind, Locale, PortfolioSnapshot } from "@folio/contracts";
import { MediaCard } from "../primitives/MediaCard";
import { Button } from "../primitives/Button";

export interface CollectionGridBlockProps {
  locale: Locale;
  snapshot: PortfolioSnapshot;
  eyebrow?: string;
  heading: string;
  collection: CollectionKind;
  source: "featured" | "latest" | "all";
  limit: number;
  columns: "2" | "3" | "4";
  viewAllHref?: string;
}

export function CollectionGridBlock({
  locale,
  snapshot,
  eyebrow,
  heading,
  collection,
  source,
  limit,
  columns,
  viewAllHref,
}: CollectionGridBlockProps) {
  const viewAllLabel = locale === "fr" ? "Voir tout" : "View all";

  const filterFeatured = <T extends { featured?: boolean }>(items: T[]) => {
    const base = source === "featured" ? items.filter((item) => item.featured) : items;
    return base.slice(0, limit);
  };

  return (
    <div>
      <div className="folio-section-header unveil">
        <div>
          {eyebrow ? (
            <div className="t-eyebrow" style={{ marginBottom: "8px" }}>
              {eyebrow}
            </div>
          ) : null}
          <h2 className="t-headline">{heading}</h2>
        </div>
        {viewAllHref ? (
          <Button href={viewAllHref} variant="ghost">
            {viewAllLabel}
          </Button>
        ) : null}
      </div>

      <div className={`folio-grid folio-grid--${columns}`}>
        {collection === "projects"
          ? filterFeatured(snapshot.projects).map((project) => (
              <MediaCard
                key={project.id}
                locale={locale}
                media={project.cover}
                eyebrow={`${project.year} · ${project.role[locale]}`}
                title={project.title[locale]}
                summary={project.summary[locale]}
                tags={project.tech}
                links={project.links}
                href={`/${locale}/projects/${project.slug}`}
              />
            ))
          : null}

        {collection === "videos"
          ? filterFeatured(snapshot.videos).map((video) => (
              <MediaCard
                key={video.id}
                locale={locale}
                media={video.thumbnail}
                eyebrow={
                  video.durationLabel
                    ? `${video.publishedOn} · ${video.durationLabel}`
                    : video.publishedOn
                }
                title={video.title[locale]}
                summary={video.description[locale]}
                tags={video.tags}
                links={[
                  {
                    kind: "video",
                    label: { en: "Watch on YouTube", fr: "Voir sur YouTube" },
                    url: video.url,
                  },
                ]}
              />
            ))
          : null}

        {collection === "certificates"
          ? filterFeatured(snapshot.certificates).map((cert) => (
              <MediaCard
                key={cert.id}
                locale={locale}
                media={cert.thumbnail}
                fit="contain"
                eyebrow={`${cert.issuer} · ${cert.issuedOn}`}
                title={cert.title[locale]}
                summary={cert.caption[locale]}
                links={cert.link ? [cert.link] : []}
              />
            ))
          : null}

        {collection === "events"
          ? filterFeatured(snapshot.events).map((ev) => (
              <MediaCard
                key={ev.id}
                locale={locale}
                media={ev.cover}
                eyebrow={`${ev.startsOn} · ${ev.location[locale]}`}
                title={ev.title[locale]}
                summary={ev.summary[locale]}
                tags={[ev.kind, ev.role[locale]]}
                links={
                  ev.url
                    ? [
                        {
                          kind: "live",
                          label: { en: "Event page", fr: "Page de l'événement" },
                          url: ev.url,
                        },
                      ]
                    : []
                }
              />
            ))
          : null}

        {collection === "achievements"
          ? filterFeatured(snapshot.achievements).map((item) => (
              <MediaCard
                key={item.id}
                locale={locale}
                media={
                  item.image ?? {
                    src: null,
                    alt: item.title[locale],
                    decorative: false,
                    aspectRatio: "16:9",
                    focalX: 50,
                    focalY: 25,
                    slotLabel: "ACHIEVEMENT · 16:9",
                  }
                }
                eyebrow={`${item.achievedOn} · ${item.category[locale]}`}
                title={item.title[locale]}
                summary={item.description[locale]}
                links={
                  item.url
                    ? [
                        {
                          kind: "live",
                          label: { en: "Details", fr: "Détails" },
                          url: item.url,
                        },
                      ]
                    : []
                }
              />
            ))
          : null}

        {collection === "posts"
          ? filterFeatured(snapshot.posts).map((post) => (
              <MediaCard
                key={post.id}
                locale={locale}
                media={post.thumbnail}
                eyebrow={`${post.platform.toUpperCase()} · ${post.postedOn}`}
                title={post.title[locale]}
                summary={post.excerpt[locale]}
                links={[
                  {
                    kind: post.platform === "linkedin" ? "linkedin" : "other",
                    label: { en: "Read post", fr: "Lire le post" },
                    url: post.url,
                  },
                ]}
              />
            ))
          : null}

        {collection === "sponsors"
          ? snapshot.sponsors.slice(0, limit).map((sponsor) => (
              <MediaCard
                key={sponsor.id}
                locale={locale}
                media={sponsor.logo}
                fit="contain"
                eyebrow={`${sponsor.kind} · ${sponsor.since}`}
                title={sponsor.name}
                summary={sponsor.blurb[locale]}
                links={
                  sponsor.url
                    ? [
                        {
                          kind: "live",
                          label: { en: "Visit", fr: "Visiter" },
                          url: sponsor.url,
                        },
                      ]
                    : []
                }
              />
            ))
          : null}
      </div>
    </div>
  );
}
