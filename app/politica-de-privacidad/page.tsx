import type { Metadata } from "next";
import { LegalPage } from "@/components/Legal/LegalPage/LegalPage";
import { BUSINESS } from "@/lib/business";
import { LEGAL_PAGES } from "@/lib/legal/routes";
import { SEO } from "@/lib/seo/seo";

/**
 * Política de privacidad (spec 07). Texto literal de
 * `docs/textos_legales/ANDAMIOS_SM8_SL-Politica_de_privacidad.pdf` (gestoría RBP Informes):
 * no se reescribe; cualquier cambio lo hace la gestoría.
 */

const PAGE = LEGAL_PAGES.privacy;
const TITLE = `${PAGE.name} | ${BUSINESS.name}`;
const DESCRIPTION = `Cómo trata ${BUSINESS.legalName} (${BUSINESS.name}) los datos personales del formulario de contacto y de la navegación, y cómo ejercer sus derechos.`;

/**
 * Imagen Open Graph de la raíz (`app/opengraph-image.tsx`): al redefinir `openGraph` en la página,
 * Next deja de heredarla, así que se enlaza a mano.
 */
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: SEO.ogImageAlt,
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE.href },
  // `openGraph` y `twitter` sustituyen (no fusionan) los del layout: se repiten los campos comunes.
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: BUSINESS.name,
    url: PAGE.href,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const MailPrivacy = () => (
  <a href={`mailto:${BUSINESS.privacyEmail}`}>{BUSINESS.privacyEmail}</a>
);

export default function Page() {
  return (
    <LegalPage title={PAGE.name}>
      <h2>1. Información al usuario</h2>

      <h3>¿Quién es el responsable del tratamiento de sus datos personales?</h3>
      <p>
        <strong>{BUSINESS.legalName}</strong> (en adelante, el RESPONSABLE), con
        NIF {BUSINESS.taxId} y domicilio en {BUSINESS.address.legalDisplay}, es
        el responsable del tratamiento de los datos personales del USUARIO y le
        informa de que estos datos serán tratados de conformidad con lo
        dispuesto en el Reglamento (UE) 2016/679, de 27 de abril (RGPD), y la
        Ley Orgánica 3/2018, de 5 de diciembre (LOPDGDD).
      </p>
      <p>
        Contacto: <MailPrivacy />
      </p>

      <h3>¿Para qué tratamos sus datos personales y con qué base legal?</h3>
      <p>
        <strong>Formulario de contacto y demás vías de contacto</strong> (correo
        electrónico, teléfono y WhatsApp)
      </p>
      <ul>
        <li>
          Atender las consultas, solicitudes de información o de presupuesto que
          nos haga llegar el USUARIO.
          <br />
          <em>
            (Base legal: aplicación de medidas precontractuales a petición del
            interesado, art. 6.1.b RGPD; y, cuando la consulta no esté
            relacionada con la contratación de nuestros servicios, interés
            legítimo del RESPONSABLE en atender las peticiones que recibe, art.
            6.1.f RGPD.)
          </em>
        </li>
      </ul>
      <p>
        <strong>Navegación por el sitio web</strong>
      </p>
      <ul>
        <li>
          Al visitar el sitio web, el proveedor de alojamiento registra de forma
          automática datos técnicos como la dirección IP, la fecha y hora de
          acceso y las páginas solicitadas, con la única finalidad de garantizar
          la seguridad y el correcto funcionamiento del sitio web. Estos datos
          no se utilizan para identificar al USUARIO ni para elaborar perfiles.
          <br />
          <em>
            (Base legal: interés legítimo del RESPONSABLE en mantener la
            seguridad del sitio web, art. 6.1.f RGPD.)
          </em>
        </li>
      </ul>
      <p>
        No se toman decisiones automatizadas ni se elaboran perfiles con los
        datos del USUARIO. Los datos facilitados no se utilizarán para el envío
        de comunicaciones comerciales.
      </p>

      <h3>¿Durante cuánto tiempo guardaremos sus datos personales?</h3>
      <ul>
        <li>
          <strong>Consultas y solicitudes:</strong> durante el tiempo necesario
          para atenderlas. Si no dan lugar a una relación comercial, se
          suprimirán en el plazo máximo de un año desde la última comunicación.
          Si se formaliza la contratación, se conservarán mientras dure la
          relación y, después, durante los plazos legalmente establecidos.
        </li>
        <li>
          <strong>Datos técnicos de navegación:</strong> durante el plazo
          limitado que establezca el proveedor de alojamiento para fines de
          seguridad.
        </li>
      </ul>
      <p>
        Cuando ya no sean necesarios, los datos se mantendrán bloqueados durante
        los plazos de prescripción de las posibles responsabilidades legales
        (art. 32 LOPDGDD) y, transcurridos estos, se suprimirán de forma segura.
      </p>

      <h3>¿A quién facilitamos sus datos personales?</h3>
      <p>
        No se cederán datos personales a terceros, salvo obligación legal. Para
        prestar el servicio, el RESPONSABLE cuenta con proveedores que acceden a
        los datos en calidad de encargados del tratamiento, con los que tiene
        suscritos los contratos exigidos por el art. 28 RGPD:
      </p>
      <ul>
        <li>Proveedores de alojamiento web.</li>
        <li>Proveedores de correo electrónico y comunicaciones.</li>
      </ul>
      <p>
        <strong>Transferencias internacionales:</strong> en caso de que alguno
        de estos proveedores trate datos personales fuera del Espacio Económico
        Europeo, la transferencia se realizará al amparo de una decisión de
        adecuación de la Comisión Europea o, en su defecto, de las cláusulas
        contractuales tipo aprobadas por la Comisión Europea (arts. 45 y 46
        RGPD).
      </p>
      <p>
        Si el USUARIO se pone en contacto a través de WhatsApp, la comunicación
        se realiza mediante un servicio de Meta Platforms, sujeto a sus propias
        condiciones y política de privacidad.
      </p>

      <h3>¿Cuáles son sus derechos?</h3>
      <p>Los derechos que asisten al USUARIO son:</p>
      <ul>
        <li>
          Derecho de acceso, rectificación, portabilidad y supresión de sus
          datos, y de limitación u oposición a su tratamiento.
        </li>
        <li>
          Derecho a presentar una reclamación ante la autoridad de control (
          <a
            href="https://www.aepd.es"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.aepd.es
          </a>
          ) si considera que el tratamiento no se ajusta a la normativa vigente.
        </li>
      </ul>
      <p>
        Para ejercerlos, puede dirigir un escrito al RESPONSABLE indicando el
        derecho que desea ejercer. Si existen dudas razonables sobre su
        identidad, podremos solicitarle la información adicional necesaria para
        confirmarla.
      </p>
      <p>
        <strong>Datos de contacto para ejercer sus derechos:</strong>
      </p>
      <p>
        {BUSINESS.legalName}. {BUSINESS.address.legalDisplay}. E-mail:{" "}
        <MailPrivacy />
      </p>

      <h3>¿Puede un menor facilitarnos sus datos?</h3>
      <p>
        Este sitio web no está dirigido a menores de 14 años. Si el RESPONSABLE
        detecta que ha recibido datos de un menor de esa edad sin la
        autorización de sus padres o tutores, procederá a suprimirlos.
      </p>

      <h2>
        2. Carácter obligatorio o facultativo de la información facilitada por
        el usuario
      </h2>
      <p>
        Los datos marcados con un asterisco (*) en el formulario de contacto son
        necesarios para atender la petición del USUARIO; si no se facilitan, no
        será posible atenderla. La inclusión de datos en los campos restantes es
        voluntaria.
      </p>
      <p>
        El USUARIO garantiza que los datos personales facilitados al RESPONSABLE
        son veraces y se hace responsable de comunicar cualquier modificación de
        los mismos. Si facilita datos de terceras personas, garantiza que les ha
        informado previamente y que cuenta con su autorización.
      </p>

      <h2>3. Medidas de seguridad</h2>
      <p>
        El RESPONSABLE trata los datos personales de conformidad con los
        principios del artículo 5 del RGPD: de manera lícita, leal y
        transparente en relación con el interesado, y de forma adecuada,
        pertinente y limitada a lo necesario en relación con los fines para los
        que son tratados.
      </p>
      <p>
        El RESPONSABLE ha implantado las medidas técnicas y organizativas
        apropiadas, conforme al RGPD y la LOPDGDD, para garantizar un nivel de
        seguridad adecuado al riesgo y proteger los derechos y libertades de los
        USUARIOS.
      </p>
      <p>
        Para más información sobre las garantías de privacidad, puede dirigirse
        al RESPONSABLE: {BUSINESS.legalName}. {BUSINESS.address.legalDisplay}.
        E-mail: <MailPrivacy />
      </p>

      <h2>4. Modificaciones de esta política</h2>
      <p>
        El RESPONSABLE podrá modificar esta política para adaptarla a cambios
        normativos o a nuevos tratamientos. La versión vigente será siempre la
        publicada en este sitio web, con su fecha de última actualización.
      </p>
    </LegalPage>
  );
}
