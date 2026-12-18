import React from "react";
import type { SectionShellConfig } from "@folio/contracts";
import { LayerStack } from "../layers/LayerStack";

export interface SectionShellProps {
  shell?: SectionShellConfig | undefined;
  children: React.ReactNode;
}

export function SectionShell({ shell, children }: SectionShellProps) {
  if (shell && !shell.visible) return null;

  const tone = shell?.tone ?? "default";
  const spacing = shell?.spacing ?? "md";
  const width = shell?.width ?? "normal";
  const layers = shell?.layers ?? [];

  const toneCls =
    tone === "raised"
      ? "folio-shell--raised"
      : tone === "inverted" || tone === "brand"
        ? "folio-shell--inverted"
        : "";

  const widthCls =
    width === "narrow"
      ? "folio-container--narrow"
      : width === "wide" || width === "full"
        ? "folio-container--wide"
        : "";

  return (
    <section
      id={shell?.anchor}
      className={`folio-shell ${toneCls} folio-shell--sp-${spacing}`.trim()}
    >
      <LayerStack layers={layers} />
      <div className={`folio-container ${widthCls}`.trim()}>{children}</div>
    </section>
  );
}
