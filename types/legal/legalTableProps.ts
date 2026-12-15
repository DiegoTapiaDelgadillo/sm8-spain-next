export interface LegalTableProps {
  /**
   * Nombre accesible de la tabla (`<caption>` oculto) (p. ej. "Gestión de cookies
   * por navegador"). Se lee, no se ve: el texto legal no tiene pie de tabla.
   */
  label: string;
  /** `<thead>` y `<tbody>` con `<th scope="col|row">` y `<td>`. */
  children: React.ReactNode;
}
