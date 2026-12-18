import type { ActionLink, Locale } from "@folio/contracts";
import { Button } from "../primitives/Button";
import { Icon } from "../primitives/Icon";

export function CtaBlock({
  locale,
  eyebrow,
  heading,
  text,
  primaryCta,
  secondaryCta,
}: {
  locale: Locale;
  eyebrow?: string;
  heading: string;
  text: string;
  primaryCta: ActionLink;
  secondaryCta?: ActionLink;
}) {
  return (
    <div
      className="unveil"
      style={{
        padding: "36px",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--c-border)",
        backgroundColor: "var(--c-surface)",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {eyebrow ? <div className="t-eyebrow">{eyebrow}</div> : null}
      <h2 className="t-headline">{heading}</h2>
      <p className="t-body" style={{ margin: 0 }}>
        {text}
      </p>
      <div className="folio-hero__actions">
        <Button
          href={primaryCta.url}
          variant="primary"
          external={primaryCta.url.startsWith("http")}
        >
          <span>{primaryCta.label[locale]}</span>
          <Icon name="arrow-right" size={16} />
        </Button>
        {secondaryCta ? (
          <Button
            href={secondaryCta.url}
            variant="secondary"
            external={secondaryCta.url.startsWith("http")}
          >
            {secondaryCta.label[locale]}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
