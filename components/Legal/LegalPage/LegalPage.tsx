import { Section } from "@/components/shared/Section/Section";
import { LEGAL_LAST_UPDATED } from "@/lib/legal/routes";
import type { LegalPageProps } from "@/types/legal/legalPageProps";

/**
 * Estilos de prosa para el texto legal (hijos de `LegalPage`), con selectores descendentes para
 * que las páginas escriban HTML semántico sin clases. Variantes de Tailwind v4 de izquierda a
 * derecha: `[&_a]:hover:` = `a:hover` dentro del bloque.
 */
const prose = [
  " text-sm leading-relaxed text-neutral-300 sm:text-base sm:leading-relaxed",
  // Títulos (Montserrat desde `globals.css`).
  " [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white sm:[&_h2]:text-2xl",
  " [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-white sm:[&_h3]:text-lg",
  // Párrafos y listas.
  " [&_p+p]:mt-4 [&>:first-child]:mt-0",
  " [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
  " [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
  " [&_li]:marker:text-yellow-400",
  " [&_strong]:font-semibold [&_strong]:text-white",
  // Enlaces.
  " [&_a]:rounded-sm [&_a]:text-yellow-400 [&_a]:underline [&_a]:underline-offset-2 [&_a]:[overflow-wrap:anywhere] [&_a]:transition-colors [&_a]:duration-200",
  " [&_a]:hover:text-yellow-300 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-yellow-400",
  // Tablas (envueltas en `LegalTable` para el scroll horizontal en móvil).
  " [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm",
  " [&_th]:border [&_th]:border-neutral-800 [&_th]:bg-neutral-900 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:align-top [&_th]:font-semibold [&_th]:text-white",
  " [&_td]:border [&_td]:border-neutral-800 [&_td]:px-3 [&_td]:py-2 [&_td]:text-left [&_td]:align-top",
].join("");

/** Envoltorio común de las páginas legales: `h1`, fecha de actualización y columna de lectura. */
export const LegalPage = ({
  title,
  children,
  lastUpdated = LEGAL_LAST_UPDATED,
}: LegalPageProps) => {
  return (
    <Section variant="page">
      <article className=" mx-auto max-w-3xl">
        <header data-reveal className=" mb-8 border-b border-b-neutral-900 pb-6">
          <h1 className=" text-2xl font-bold text-white sm:text-4xl">{title}</h1>
          <p className=" mt-3 text-sm italic text-neutral-400">
            Última actualización:{" "}
            <time dateTime={lastUpdated.iso}>{lastUpdated.display}</time>
          </p>
        </header>
        <div className={prose}>{children}</div>
      </article>
    </Section>
  );
};
