import type { ExperienceItem, Locale } from "@folio/contracts";

export function TimelineBlock({
  locale,
  eyebrow,
  heading,
  items,
}: {
  locale: Locale;
  eyebrow?: string;
  heading: string;
  items: ExperienceItem[];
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

      <div className="folio-timeline">
        {items.map((item) => (
          <article key={item.id} className="folio-timeline__item unveil">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "8px",
                marginBottom: "8px",
              }}
            >
              <span className="t-eyebrow">
                {item.kind === "education"
                  ? locale === "fr"
                    ? "Formation"
                    : "Education"
                  : locale === "fr"
                    ? "Expérience"
                    : "Experience"}{" "}
                · {item.org}
              </span>
              <span className="t-mono-sm" style={{ color: "var(--c-fg-variant)" }}>
                {item.startOn} — {item.endOn ?? (locale === "fr" ? "Présent" : "Present")}
              </span>
            </div>

            <h3
              style={{ margin: "0 0 8px", fontSize: "1.15rem", fontFamily: "var(--font-display)" }}
            >
              {item.role[locale]}
            </h3>

            <p className="t-body" style={{ margin: "0 0 12px" }}>
              {item.summary[locale]}
            </p>

            {item.bullets.length > 0 ? (
              <ul style={{ margin: "0 0 12px", paddingLeft: "18px", color: "var(--c-fg-variant)" }}>
                {item.bullets.map((b, i) => (
                  <li key={i} style={{ marginBottom: "4px", fontSize: "0.9rem" }}>
                    {b[locale]}
                  </li>
                ))}
              </ul>
            ) : null}

            {item.tags.length > 0 ? (
              <div className="folio-card__meta">
                {item.tags.map((t) => (
                  <span key={t} className="folio-tag">
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
