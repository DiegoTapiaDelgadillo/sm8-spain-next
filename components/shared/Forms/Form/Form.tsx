import Link from "next/link";
import { FormProps } from "@/types/shared/forms/form";
import { BUSINESS } from "@/lib/business";
import { LEGAL_PAGES } from "@/lib/legal/routes";
import { MainButton } from "../../Buttons/MainButton/MainButton";
import { PaperAirplane } from "../../Icons/PaperAirplane";

const labelClasses = " font-semibold text-neutral-300";

export const Form = (props: FormProps) => {
  return (
    // `data-reveal-group`: los campos (hijos directos) entran escalonados una sola vez. Es un
    // atributo fijo (igual en servidor y cliente); los `FieldError` van dentro de cada campo,
    // así que no se animan al aparecer.
    <form
      onSubmit={props.onSubmit}
      noValidate
      data-reveal-group
      className=" grid gap-4 mt-4"
    >
      {props.children}

      {/* Cláusula informativa, 1ª capa (spec 07). Texto literal de la gestoría: sin casilla
          «Acepto…», solo se informa. Un único hijo para el escalonado del grupo. */}
      <div className=" text-xs leading-relaxed text-neutral-400">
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
          <Link
            href={LEGAL_PAGES.privacy.href}
            className=" rounded-sm text-yellow-400 underline underline-offset-2 transition-colors duration-200 hover:text-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            política de privacidad
          </Link>
          .
        </p>
      </div>

      <MainButton
        text={props.isSubmitting ? "Enviando…" : "Enviar"}
        type="submit"
        busy={props.isSubmitting}
        icon={<PaperAirplane className=" w-4" />}
      />
    </form>
  );
};
