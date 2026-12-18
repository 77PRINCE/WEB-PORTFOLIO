import type { ActionLink, Locale, MediaRef } from "@folio/contracts";
import { Icon, type IconName } from "./Icon";
import { MediaImage } from "./MediaImage";

export interface MediaCardProps {
  locale: Locale;
  media: MediaRef;
  eyebrow: string;
  title: string;
  summary: string;
  tags?: string[];
  links?: ActionLink[];
  href?: string;
  fit?: "cover" | "contain";
}

function mapLinkIcon(kind: ActionLink["kind"]): IconName {
  if (kind === "repo") return "repo";
  if (kind === "video") return "video";
  if (kind === "credential") return "credential";
  if (kind === "linkedin") return "linkedin";
  if (kind === "whatsapp") return "whatsapp";
  if (kind === "email") return "email";
  return "live";
}

export function MediaCard({
  locale,
  media,
  eyebrow,
  title,
  summary,
  tags = [],
  links = [],
  href,
  fit = "cover",
}: MediaCardProps) {
  return (
    <article className="folio-card unveil">
      {href ? (
        <a href={href} aria-label={title}>
          <MediaImage media={media} fit={fit} sizes="(max-width: 768px) 92vw, 380px" />
        </a>
      ) : (
        <MediaImage media={media} fit={fit} sizes="(max-width: 768px) 92vw, 380px" />
      )}

      <div className="t-eyebrow">{eyebrow}</div>

      <h3 className="folio-card__title">{href ? <a href={href}>{title}</a> : title}</h3>

      <p className="folio-card__summary">{summary}</p>

      {tags.length > 0 ? (
        <div className="folio-card__meta">
          {tags.slice(0, 4).map((tag) => (
            <span key={tag} className="folio-tag">
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      {links.length > 0 ? (
        <div className="folio-card__links">
          {links.map((link) => {
            const external = link.url.startsWith("http");
            return (
              <a
                key={`${link.kind}-${link.url}`}
                className="folio-card__link"
                href={link.url}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <Icon name={mapLinkIcon(link.kind)} size={15} />
                <span>{link.label[locale]}</span>
              </a>
            );
          })}
        </div>
      ) : null}
    </article>
  );
}
