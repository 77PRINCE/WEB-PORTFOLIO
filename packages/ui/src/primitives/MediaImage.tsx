import type { MediaRef } from "@folio/contracts";

export interface MediaImageProps {
  media: MediaRef;
  sizes?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
  className?: string;
}

const RATIO_CLASS: Record<MediaRef["aspectRatio"], string> = {
  "16:9": "folio-media-frame--16-9",
  "4:3": "folio-media-frame--4-3",
  "1:1": "folio-media-frame--1-1",
  "3:4": "folio-media-frame--3-4",
};

const DEFAULT_DIMENSIONS: Record<MediaRef["aspectRatio"], { width: number; height: number }> = {
  "16:9": { width: 1280, height: 720 },
  "4:3": { width: 1200, height: 900 },
  "1:1": { width: 800, height: 800 },
  "3:4": { width: 900, height: 1200 },
};

export function MediaImage({
  media,
  sizes = "(max-width: 768px) 100vw, 480px",
  priority = false,
  fit = "cover",
  className = "",
}: MediaImageProps) {
  const ratioClass = RATIO_CLASS[media.aspectRatio];
  const fitClass = fit === "contain" ? "folio-media-frame--contain" : "";
  const dims = DEFAULT_DIMENSIONS[media.aspectRatio];
  const width = media.width ?? dims.width;
  const height = media.height ?? dims.height;

  if (!media.src) {
    return (
      <div
        className={`folio-media-frame ${ratioClass} ${className}`.trim()}
        role={media.decorative ? undefined : "img"}
        aria-label={media.decorative ? undefined : media.alt}
        aria-hidden={media.decorative || undefined}
      >
        <div className="folio-media-placeholder">
          <span className="folio-media-placeholder__tag">
            {media.slotLabel ?? `MEDIA SLOT · ${media.aspectRatio}`}
          </span>
          <span className="folio-media-placeholder__hint">{media.alt}</span>
        </div>
      </div>
    );
  }

  const avifSet = media.variants
    ?.filter((v) => v.avif)
    .map((v) => `${v.avif} ${v.width}w`)
    .join(", ");
  const webpSet = media.variants?.map((v) => `${v.webp} ${v.width}w`).join(", ");

  return (
    <div className={`folio-media-frame ${ratioClass} ${fitClass} ${className}`.trim()}>
      <picture>
        {avifSet ? <source type="image/avif" srcSet={avifSet} sizes={sizes} /> : null}
        {webpSet ? <source type="image/webp" srcSet={webpSet} sizes={sizes} /> : null}
        <img
          src={media.src}
          alt={media.decorative ? "" : media.alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          style={{ objectPosition: `${media.focalX}% ${media.focalY}%` }}
        />
      </picture>
    </div>
  );
}
