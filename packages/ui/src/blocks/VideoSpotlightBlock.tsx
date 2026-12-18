import type { Locale, Video } from "@folio/contracts";
import { Button } from "../primitives/Button";
import { Icon } from "../primitives/Icon";
import { MediaImage } from "../primitives/MediaImage";

export function VideoSpotlightBlock({
  locale,
  eyebrow,
  heading,
  video,
}: {
  locale: Locale;
  eyebrow?: string;
  heading: string;
  video: Video | undefined;
}) {
  if (!video) return null;

  return (
    <div
      className="unveil"
      style={{
        display: "grid",
        gap: "28px",
        padding: "24px",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--c-border)",
        backgroundColor: "var(--c-surface)",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        alignItems: "center",
      }}
    >
      <MediaImage media={video.thumbnail} sizes="(max-width: 768px) 90vw, 540px" />
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {eyebrow ? <div className="t-eyebrow">{eyebrow}</div> : null}
        <h2 className="t-headline-md">{heading}</h2>
        <h3 style={{ margin: 0, fontSize: "1.125rem", color: "var(--c-fg)" }}>
          {video.title[locale]}
        </h3>
        <p className="t-body" style={{ margin: 0 }}>
          {video.description[locale]}
        </p>
        <div>
          <Button href={video.url} variant="primary" external={true}>
            <Icon name="youtube" size={16} />
            <span>{locale === "fr" ? "Regarder sur YouTube" : "Watch on YouTube"}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
