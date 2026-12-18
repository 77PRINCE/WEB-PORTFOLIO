import React from "react";

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="folio-tag">{children}</span>;
}
