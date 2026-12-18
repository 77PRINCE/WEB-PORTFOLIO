import React from "react";

export interface ButtonProps {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  external?: boolean;
}

export function Button({ href, variant = "primary", children, external = false }: ButtonProps) {
  const cls = `folio-btn folio-btn--${variant}`;
  if (href) {
    return (
      <a
        className={cls}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls}>
      {children}
    </button>
  );
}
