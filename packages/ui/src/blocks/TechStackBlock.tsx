import type { Locale, TechCategory, TechItem } from "@folio/contracts";

const CATEGORY_LABEL: Record<TechCategory, { en: string; fr: string }> = {
  language: { en: "Languages", fr: "Langages" },
  framework: { en: "Frameworks", fr: "Frameworks" },
  cloud: { en: "Cloud & Infra", fr: "Cloud & Infra" },
  database: { en: "Databases", fr: "Bases de données" },
  tool: { en: "Tools", fr: "Outils" },
  practice: { en: "Practices", fr: "Pratiques" },
};

export function TechStackBlock({
  locale,
  eyebrow,
  heading,
  items,
}: {
  locale: Locale;
  eyebrow?: string;
  heading: string;
  items: TechItem[];
}) {
  const categories: TechCategory[] = [
    "language",
    "framework",
    "cloud",
    "database",
    "tool",
    "practice",
  ];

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

      <div className="folio-grid folio-grid--3">
        {categories.map((cat) => {
          const group = items.filter((item) => item.category === cat);
          if (group.length === 0) return null;
          return (
            <div key={cat} className="folio-card unveil">
              <div className="t-eyebrow">{CATEGORY_LABEL[cat][locale]}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {group.map((item) => (
                  <span key={item.id} className="folio-pill">
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
