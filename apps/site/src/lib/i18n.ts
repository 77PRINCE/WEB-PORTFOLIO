import type { Locale } from "@folio/contracts";

export const LOCALES: readonly Locale[] = ["en", "fr"] as const;

export function parseLocale(raw: string | undefined): Locale {
  return raw === "fr" ? "fr" : "en";
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

export function switchLocalePath(currentPath: string, targetLocale: Locale): string {
  const cleaned = currentPath.replace(/^\/(en|fr)(?=\/|$)/, "");
  const suffix = cleaned === "" || cleaned === "/" ? "/" : cleaned;
  return `/${targetLocale}${suffix === "/" ? "/" : suffix}`;
}

export const NAV_ITEMS = [
  { key: "projects", href: "/projects", label: { en: "Projects", fr: "Projets" } },
  { key: "videos", href: "/videos", label: { en: "Videos", fr: "Vidéos" } },
  { key: "experience", href: "/experience", label: { en: "Experience", fr: "Parcours" } },
  { key: "engineering", href: "/engineering", label: { en: "Engineering", fr: "Ingénierie" } },
  { key: "about", href: "/about", label: { en: "About", fr: "À propos" } },
  { key: "contact", href: "/contact", label: { en: "Contact", fr: "Contact" } },
] as const;
