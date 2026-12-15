export interface LegalLastUpdated {
  /** Fecha ISO para `<time dateTime>` (`2026-12-11`). */
  iso: string;
  /** Fecha para mostrar (`11 de diciembre de 2026`). */
  display: string;
}

export interface LegalPageProps {
  /** Título de la página; se pinta como el único `h1`. */
  title: string;
  /** Texto legal: `h2`, `h3`, `p`, `ul`/`ol`, `a`, `strong` y `LegalTable` reciben estilo. */
  children: React.ReactNode;
  /** Por defecto `LEGAL_LAST_UPDATED` (`lib/legal/routes.ts`). */
  lastUpdated?: LegalLastUpdated;
}
