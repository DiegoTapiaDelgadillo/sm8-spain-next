import type { LegalTableProps } from "@/types/legal/legalTableProps";

/**
 * Tabla de un texto legal dentro de `LegalPage` (que le da bordes, padding y colores).
 * Las URL largas se parten (`overflow-wrap: anywhere` en `LegalPage`), así que la tabla cabe
 * a 320 px y no necesita zona de desplazamiento enfocable. `overflow-x-auto` queda solo como
 * red de seguridad. El nombre accesible va en un `<caption>` oculto (una sola vez).
 */
export const LegalTable = ({ label, children }: LegalTableProps) => {
  return (
    <div className=" my-6 overflow-x-auto">
      <table>
        <caption className=" sr-only">{label}</caption>
        {children}
      </table>
    </div>
  );
};
