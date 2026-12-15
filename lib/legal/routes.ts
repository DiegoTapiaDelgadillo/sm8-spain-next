/**
 * Páginas legales (spec 07). Única fuente de rutas y nombres: las usan el Footer,
 * la cláusula del formulario, los enlaces cruzados de las páginas y el sitemap.
 */
export const LEGAL_PAGES = {
  legalNotice: { href: "/aviso-legal", name: "Aviso legal" },
  privacy: { href: "/politica-de-privacidad", name: "Política de privacidad" },
  cookies: { href: "/politica-de-cookies", name: "Política de cookies" },
} as const;

/** Fecha de "Última actualización" de los textos de la gestoría (11/12/2026). */
export const LEGAL_LAST_UPDATED = {
  iso: "2026-12-11",
  display: "11 de diciembre de 2026",
} as const;
