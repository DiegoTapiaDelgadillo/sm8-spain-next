import type { CSSProperties } from "react";
import { MainButton } from "@/components/shared/Buttons/MainButton/MainButton";
import { DownloadSvg } from "@/components/shared/Icons/Download";
import { Section } from "@/components/shared/Section/Section";
import { Titles } from "@/components/shared/Titles/Titles";
import { BlurImage } from "@/components/shared/BlurImage/BlurImage";
import manual from "@/public/img/manual.png";

export const ManualSection = () => {
  return (
    <Section>
      <div className="  flex justify-center w-full">
        {/* Proporción real de la imagen (1:1, sin `fill`): ancho completo en móvil
            hasta 24rem (el antiguo w-96). El marco lleva el revelado `image`. */}
        <div data-reveal="image" className=" w-full max-w-96">
          <BlurImage
            src={manual}
            sizes="(min-width: 26rem) 24rem, calc(100vw - 2rem)"
            alt="Portada de la ficha técnica del andamio multidireccional SM8"
            wrapperClassName="w-full"
            className="h-auto w-full rounded-2xl "
          />
        </div>
      </div>
      <div className=" mt-8 mb-6">
        <Titles
          titleClassName=" text-center"
          subtitleClassName=" text-center"
          title="Ficha técnica del andamio multidireccional SM8"
          subtitle="Consulta la ficha técnica completa del Sistema Multidireccional SM8: componentes, capacidades de carga y configuraciones disponibles. Disponible en alquiler y en venta."
        />
      </div>

      {/* Título (palabras) → subtítulo (--i 2, en Titles) → botón. */}
      <div
        data-reveal
        style={{ "--i": 3 } as CSSProperties}
        className=" w-full flex justify-center"
      >
        <a
          href="https://publuu.com/flip-book/177837/447636"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MainButton
            icon={<DownloadSvg className="w-4" />}
            text="Ver ficha técnica"
          />
        </a>
      </div>
    </Section>
  );
};
