import type { Locale, Sponsor } from "@folio/contracts";
import { MediaImage } from "../primitives/MediaImage";

export function LogoWallBlock({
  locale,
  eyebrow,
  heading,
  sponsors,
}: {
  locale: Locale;
  eyebrow?: string;
  heading: string;
  sponsors: Sponsor[];
}) {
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
      </div>

      <div className="folio-grid folio-grid--4">
        {sponsors.map((s) => (
          <div key={s.id} className="folio-card unveil">
            <MediaImage media={s.logo} fit="contain" />
            <div className="t-eyebrow">{s.kind}</div>
            <h3 className="folio-card__title">{s.name}</h3>
            <p className="folio-card__summary">{s.blurb[locale]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
