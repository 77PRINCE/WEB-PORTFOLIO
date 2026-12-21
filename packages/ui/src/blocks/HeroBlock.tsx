import type { ActionLink, Locale, Profile, SocialLink } from "@folio/contracts";
import { Button } from "../primitives/Button";
import { Icon } from "../primitives/Icon";
import { MediaImage } from "../primitives/MediaImage";

export interface HeroBlockProps {
  locale: Locale;
  profile: Profile;
  socialLinks: SocialLink[];
  eyebrow?: string;
  ctas: ActionLink[];
  showPortrait: boolean;
  showSocials: boolean;
}

export function HeroBlock({
  locale,
  profile,
  socialLinks,
  eyebrow,
  ctas,
  showPortrait,
  showSocials,
}: HeroBlockProps) {
  const visibleSocials = socialLinks.filter((s) => s.visible);

  return (
    <div className="folio-hero">
      <div className="folio-hero__content">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
          <span className="folio-pill">
            <span className="folio-signal-dot" aria-hidden="true" />
            <span>{profile.availability[locale]}</span>
          </span>
          {eyebrow ? <span className="t-eyebrow">{eyebrow}</span> : null}
        </div>

        <h1 className="t-display">
          {profile.displayName} {profile.italicSurname ? <em>{profile.italicSurname}</em> : null}
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: "var(--step-2)",
            fontWeight: 600,
            color: "var(--c-fg)",
            lineHeight: 1.35,
          }}
        >
          {profile.headline[locale]}
        </p>

        <p className="t-body" style={{ margin: 0 }}>
          {profile.subline[locale]}
        </p>

        {ctas.length > 0 ? (
          <div className="folio-hero__actions">
            {ctas.map((cta, idx) => (
              <Button
                key={`${cta.url}-${idx}`}
                href={cta.url}
                variant={idx === 0 ? "primary" : "secondary"}
                external={cta.url.startsWith("http")}
              >
                <span>{cta.label[locale]}</span>
                {idx === 0 ? <Icon name="arrow-right" size={16} /> : null}
              </Button>
            ))}
          </div>
        ) : null}

        {showSocials && visibleSocials.length > 0 ? (
          <div className="folio-hero__socials">
            {visibleSocials.map((s) => (
              <a
                key={s.id}
                className="folio-social-chip"
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel={s.url.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.label}
              >
                <Icon name={s.platform} size={16} />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>

      {showPortrait ? (
        <div className="folio-hero__portrait">
          <MediaImage
            media={profile.heroPortrait}
            priority={true}
            sizes="(max-width: 960px) 88vw, 420px"
          />
        </div>
      ) : null}
    </div>
  );
}
