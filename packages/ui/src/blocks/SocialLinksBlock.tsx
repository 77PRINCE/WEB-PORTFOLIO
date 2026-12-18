import type { SocialLink } from "@folio/contracts";
import { Icon } from "../primitives/Icon";

export function SocialLinksBlock({
  heading,
  socialLinks,
}: {
  heading?: string;
  socialLinks: SocialLink[];
}) {
  const visible = socialLinks.filter((s) => s.visible);
  return (
    <div className="unveil" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {heading ? <h2 className="t-headline-md">{heading}</h2> : null}
      <div className="folio-hero__socials">
        {visible.map((s) => (
          <a
            key={s.id}
            className="folio-social-chip"
            href={s.url}
            target={s.url.startsWith("http") ? "_blank" : undefined}
            rel={s.url.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            <Icon name={s.platform} size={16} />
            <span>{s.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
