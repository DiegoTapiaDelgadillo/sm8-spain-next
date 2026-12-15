export interface SectionProps {
  children: React.ReactNode;
  id?: string;
  /**
   * - `default`: sección de la landing (borde superior y mucho aire vertical).
   * - `page`: primer bloque de una página interna (p. ej. las legales): sin borde y con el
   *   espacio superior justo para la navbar fija.
   */
  variant?: "default" | "page";
}

export interface SectionAnchorProps {
  id?: string;
}
