import type { Locale, Profile } from "@folio/contracts";
import { Button } from "../primitives/Button";
import { Icon } from "../primitives/Icon";

export function ContactFormBlock({
  locale,
  profile,
  heading,
  description,
}: {
  locale: Locale;
  profile: Profile;
  heading: string;
  description: string;
}) {
  const emailHref = `mailto:${profile.publicEmail}`;
  const whatsappDigits = profile.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappHref = `https://wa.me/237${whatsappDigits}`;

  return (
    <div
      className="unveil"
      style={{
        padding: "32px",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--c-border)",
        backgroundColor: "var(--c-surface)",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
      }}
    >
      <h2 className="t-headline">{heading}</h2>
      <p className="t-body" style={{ margin: 0 }}>
        {description}
      </p>
      <div className="folio-hero__actions">
        <Button href={emailHref} variant="primary">
          <Icon name="email" size={16} />
          <span>{profile.publicEmail}</span>
        </Button>
        <Button href={whatsappHref} variant="secondary" external={true}>
          <Icon name="whatsapp" size={16} />
          <span>
            {locale === "fr" ? "WhatsApp" : "WhatsApp"} ({profile.whatsappNumber})
          </span>
        </Button>
      </div>
    </div>
  );
}
