import type { Layer } from "@folio/contracts";

const SIZE_PX: Record<Layer["size"], string> = {
  xs: "160px",
  sm: "260px",
  md: "380px",
  lg: "520px",
  xl: "720px",
  cover: "100%",
};

const COLOR_VAR: Record<Layer["color"], string> = {
  accent: "var(--c-accent)",
  signal: "var(--c-signal)",
  border: "var(--c-border)",
  surface: "var(--c-surface)",
  fg: "var(--c-fg)",
};

const BLUR_PX: Record<Layer["blur"], string> = {
  none: "0px",
  sm: "24px",
  md: "48px",
  lg: "84px",
};

export function LayerStack({ layers }: { layers: Layer[] }) {
  if (layers.length === 0) return null;

  return (
    <div className="folio-layers" aria-hidden="true">
      {layers.map((layer, idx) => {
        const size = SIZE_PX[layer.size];
        const color = COLOR_VAR[layer.color];
        const blur = BLUR_PX[layer.blur];

        return (
          <div
            key={`${layer.kind}-${idx}`}
            className={`folio-layer folio-layer--${layer.kind}`}
            style={{
              left: layer.kind === "grid" ? undefined : `${layer.x}%`,
              top: layer.kind === "grid" ? undefined : `${layer.y}%`,
              width: layer.kind === "grid" ? undefined : size,
              height: layer.kind === "grid" ? undefined : size,
              opacity: layer.opacity / 100,
              mixBlendMode: layer.blend,
              filter: blur === "0px" ? undefined : `blur(${blur})`,
              ["--layer-color" as string]: color,
            }}
          />
        );
      })}
    </div>
  );
}
