import type { Locale } from "@folio/contracts";

export function StatsBlock({
  locale,
  items,
}: {
  locale: Locale;
  items: Array<{ label: { en: string; fr: string }; value: string }>;
}) {
  return (
    <div className="folio-grid folio-grid--4 unveil">
      {items.map((item, idx) => (
        <div key={idx} className="folio-card">
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--step-3)",
              fontWeight: 600,
              color: "var(--c-accent)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {item.value}
          </div>
          <div className="t-eyebrow">{item.label[locale]}</div>
        </div>
      ))}
    </div>
  );
}
