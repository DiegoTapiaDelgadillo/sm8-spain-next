import { BUSINESS } from "@/lib/business";

/**
 * Esqueleto del formulario mientras se descarga `ContactForm` (specs 06 y 07). Copia su
 * estructura (tarjeta, cabecera, leyenda "* Campos obligatorios", 3 campos, mensaje, cláusula
 * informativa y botón) con las mismas medidas (medidas por QA a 320, 375, 768 y 1280 px) para
 * que el cambio no mueva el contenido. Decorativo salvo el aviso para lectores de pantalla.
 * Si cambia la cláusula de `Form`, cambiarla también aquí (mismo texto y clases).
 */
const labelClasses = " font-semibold text-neutral-300";

const FIELD_LABELS = ["Nombre completo", "Teléfono", "Correo electrónico"];

const Box = ({ className }: { className: string }) => (
  <div
    aria-hidden="true"
    className={` rounded-xl border border-neutral-800 bg-neutral-900/40 ${className}`}
  />
);

export const ContactFormSkeleton = () => (
  <div
    aria-busy="true"
    className=" border border-neutral-800 w-full rounded-xl bg-linear-to-b from-neutral-900/60 to-black p-4 md:p-8"
  >
    <div>
      <p className=" text-white">Empieza la conversación</p>
      <p className=" text-neutral-400 text-xs">
        Cuéntanos en qué podemos ayudarte
      </p>
    </div>
    <p role="status" className=" sr-only">
      Cargando el formulario de contacto…
    </p>
    <div aria-hidden="true" className=" grid gap-4 mt-4">
      <p className=" text-xs text-neutral-400">
        <span className=" text-yellow-400">*</span> Campos obligatorios
      </p>
      {FIELD_LABELS.map((label) => (
        <div key={label}>
          <p className=" text-sm leading-6 text-neutral-400">
            {label} <span className=" text-yellow-400">*</span>
          </p>
          <Box className=" mt-1 h-[46px] md:h-[38px]" />
        </div>
      ))}
      <div>
        <p className=" text-sm leading-6 text-neutral-400">
          Mensaje <span className=" text-yellow-400">*</span>
        </p>
        {/* 70/58 px del textarea + ~6 px de su línea inline. */}
        <Box className=" mt-1 h-[76px] md:h-[64px]" />
      </div>
      {/* Misma cláusula (texto y clases) que `Form`, invisible: salta de línea igual. El
          enlace es un `<span>` (no se puede enfocar ni se ve). */}
      <div className=" invisible text-xs leading-relaxed text-neutral-400">
        <p>
          <strong className={labelClasses}>Protección de datos personales</strong>
        </p>
        <p className=" mt-1">
          <strong className={labelClasses}>Responsable:</strong>{" "}
          {BUSINESS.legalName}.{" "}
          <strong className={labelClasses}>Finalidad:</strong> atender su
          consulta o solicitud de presupuesto.{" "}
          <strong className={labelClasses}>Derechos:</strong> puede ejercer sus
          derechos de acceso, rectificación, supresión y demás derechos que le
          asisten. Más información en nuestra{" "}
          <span className=" underline underline-offset-2">
            política de privacidad
          </span>
          .
        </p>
      </div>
      <Box className=" h-[30px] rounded-full" />
    </div>
  </div>
);
