import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/Legal/LegalPage/LegalPage";
import { LegalTable } from "@/components/Legal/LegalTable/LegalTable";
import { BUSINESS } from "@/lib/business";
import { LEGAL_PAGES } from "@/lib/legal/routes";
import { SEO } from "@/lib/seo/seo";

/**
 * Política de cookies (spec 07). Texto literal de
 * `docs/textos_legales/ANDAMIOS_SM8_SL-Politica_de_cookies.pdf` (gestoría RBP Informes):
 * no se reescribe; cualquier cambio lo hace la gestoría.
 */

const PAGE = LEGAL_PAGES.cookies;
const TITLE = `${PAGE.name} | ${BUSINESS.name}`;
const DESCRIPTION = `Política de cookies de ${BUSINESS.name}: este sitio web no instala cookies propias ni de terceros. Cómo gestionarlas y eliminarlas en tu navegador.`;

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

/** Dominio sin protocolo (`www.sm8.es`), como lo escribe el texto legal. */
const DOMAIN = new URL(BUSINESS.url).host;

/**
 * Ayuda de los navegadores, tal cual en el PDF salvo Chrome, que allí va con `http://`
 * y aquí con `https://` (misma página).
 */
const BROWSERS = [
  {
    name: "Chrome",
    url: "https://support.google.com/chrome/answer/95647?hl=es",
  },
  {
    name: "Edge",
    url: "https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09",
  },
  {
    name: "Firefox",
    url: "https://support.mozilla.org/es/kb/Borrar%20cookies",
  },
  {
    name: "Safari",
    url: "https://support.apple.com/es-es/guide/safari/sfri11471/mac",
  },
  {
    name: "Opera",
    url: "https://help.opera.com/en/latest/security-and-privacy/#clearBrowsingData",
  },
] as const;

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

export default function Page() {
  return (
    <LegalPage title={PAGE.name}>
      <h2>
        Información sobre <em>cookies</em>
      </h2>
      <p>
        Conforme a la Ley 34/2002, de 11 de julio, de servicios de la sociedad
        de la información y de comercio electrónico (LSSI), en relación con el
        Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de
        abril de 2016, General de Protección de Datos (RGPD) y la Ley Orgánica
        3/2018, de 5 de diciembre, de Protección de Datos y Garantía de los
        Derechos Digitales (LOPDGDD), es obligado obtener el consentimiento
        expreso del usuario de todas las páginas web que usan <em>cookies</em>{" "}
        prescindibles, antes de que este navegue por ellas.
      </p>

      <h2>
        ¿Qué son las <em>cookies</em>?
      </h2>
      <p>
        Las <em>cookies</em> y otras tecnologías similares, tales como{" "}
        <em>local shared objects</em>, <em>flash cookies</em> o píxeles, son
        herramientas empleadas por los servidores web para almacenar y recuperar
        información acerca de sus visitantes, así como para ofrecer un correcto
        funcionamiento del sitio.
      </p>
      <p>
        Mediante el uso de estos dispositivos se permite al servidor web
        recordar algunos datos concernientes al usuario, como sus preferencias
        para la visualización de las páginas de ese servidor, nombre y
        contraseña, productos que más le interesan, etc.
      </p>

      <h2>
        <em>Cookies</em> afectadas por la normativa y <em>cookies</em>{" "}
        exceptuadas
      </h2>
      <p>
        Según la directiva de la UE, las <em>cookies</em> que requieren el
        consentimiento informado por parte del usuario son las <em>cookies</em>{" "}
        de analítica y las de publicidad y afiliación, quedando exceptuadas las
        de carácter técnico y las necesarias para el funcionamiento del sitio
        web o la prestación de servicios expresamente solicitados por el
        usuario.
      </p>

      <h2>
        Tipos de <em>cookies</em>
      </h2>

      <h3>Según la finalidad</h3>
      <ul>
        <li>
          <strong>
            <em>Cookies</em> técnicas y funcionales
          </strong>
          : son aquellas que permiten al usuario la navegación a través de una
          página web, plataforma o aplicación y la utilización de las diferentes
          opciones o servicios que en ella existan.
        </li>
        <li>
          <strong>
            <em>Cookies</em> analíticas
          </strong>
          : son aquellas que permiten al responsable de las mismas el
          seguimiento y análisis del comportamiento de los usuarios de los
          sitios web a los que están vinculadas. La información recogida
          mediante este tipo de <em>cookies</em> se utiliza en la medición de la
          actividad de los sitios web, aplicaciones o plataformas y para la
          elaboración de perfiles de navegación de los usuarios de dichos
          sitios, aplicaciones y plataformas, con el fin de introducir mejoras
          en función del análisis de los datos de uso que hacen los usuarios del
          servicio.
        </li>
        <li>
          <strong>
            <em>Cookies</em> publicitarias
          </strong>
          : son aquellas que permiten la gestión, de la forma más eficaz
          posible, de los espacios publicitarios que, en su caso, el editor haya
          incluido en una página web, aplicación o plataforma desde la que
          presta el servicio solicitado en base a criterios como el contenido
          editado o la frecuencia con la que se muestran los anuncios.
        </li>
        <li>
          <strong>
            <em>Cookies</em> de publicidad comportamental
          </strong>
          : recogen información sobre las preferencias y elecciones personales
          del usuario (<em>retargeting</em>) para permitir la gestión, de la
          forma más eficaz posible, de los espacios publicitarios que, en su
          caso, el editor haya incluido en una página web, aplicación o
          plataforma desde la que presta el servicio solicitado.
        </li>
        <li>
          <strong>
            <em>Cookies</em> sociales
          </strong>
          : son establecidas por las plataformas de redes sociales en los
          servicios para permitirle compartir contenido con sus amigos y redes.
          Las plataformas de medios sociales tienen la capacidad de rastrear su
          actividad en línea fuera de los servicios. Esto puede afectar al
          contenido y los mensajes que ve en otros servicios que visita.
        </li>
        <li>
          <strong>
            <em>Cookies</em> de afiliados
          </strong>
          : permiten hacer un seguimiento de las visitas procedentes de otras
          webs, con las que el sitio web establece un contrato de afiliación
          (empresas de afiliación).
        </li>
        <li>
          <strong>
            <em>Cookies</em> de seguridad
          </strong>
          : almacenan información cifrada para evitar que los datos guardados en
          ellas sean vulnerables a ataques maliciosos de terceros.
        </li>
      </ul>

      <h3>Según la propiedad</h3>
      <ul>
        <li>
          <strong>
            <em>Cookies</em> propias
          </strong>
          : son aquellas que se envían al equipo terminal del usuario desde un
          equipo o dominio gestionado por el propio editor y desde el que se
          presta el servicio solicitado por el usuario.
        </li>
        <li>
          <strong>
            <em>Cookies</em> de terceros
          </strong>
          : son aquellas que se envían al equipo terminal del usuario desde un
          equipo o dominio que no es gestionado por el editor, sino por otra
          entidad que trata los datos obtenidos a través de las <em>cookies</em>
          .
        </li>
      </ul>

      <h3>Según el plazo de conservación</h3>
      <ul>
        <li>
          <strong>
            <em>Cookies</em> de sesión
          </strong>
          : son un tipo de <em>cookies</em> diseñadas para recabar y almacenar
          datos mientras el usuario accede a una página web.
        </li>
        <li>
          <strong>
            <em>Cookies</em> persistentes
          </strong>
          : son un tipo de <em>cookies</em> en el que los datos siguen
          almacenados en el terminal y pueden ser accedidos y tratados durante
          un período definido por el responsable de la <em>cookie</em>, y que
          puede ir de unos minutos a varios años.
        </li>
      </ul>

      <h2>Tratamiento de datos personales</h2>
      <p>
        Al no instalarse <em>cookies</em>, este sitio web no trata datos
        personales a través de ellas. La información sobre el resto de
        tratamientos de datos personales que realiza {BUSINESS.legalName} se
        encuentra en nuestra{" "}
        <strong>
          <Link href={LEGAL_PAGES.privacy.href}>Política de privacidad</Link>
        </strong>
        .
      </p>
      <p>
        <strong>Datos de contacto para ejercer sus derechos:</strong>
      </p>
      <p>
        {BUSINESS.legalName}. {BUSINESS.address.legalDisplay}. E-mail:{" "}
        <a href={`mailto:${BUSINESS.privacyEmail}`}>{BUSINESS.privacyEmail}</a>
      </p>

      <h2>
        <em>Cookies</em> utilizadas en este sitio web
      </h2>

      <h3>
        <em>Cookies</em> controladas por el editor
      </h3>
      <p>
        <strong>
          No se instalan <em>cookies</em> controladas por el editor.
        </strong>
      </p>

      <h3>
        <em>Cookies</em> de terceros
      </h3>
      <p>
        Los servicios de terceros son ajenos al control del editor. Los
        proveedores pueden modificar en todo momento sus condiciones de
        servicio, finalidad y utilización de las <em>cookies</em>, etc.
      </p>
      <p>
        <strong>Proveedores externos de este sitio web:</strong>
      </p>
      <p>
        <strong>
          No se instalan <em>cookies</em> controladas por terceros.
        </strong>
      </p>

      <h2>Enlaces a sitios de terceros</h2>
      <p>
        Este sitio web contiene enlaces a servicios de terceros (WhatsApp,
        Facebook e Instagram). Estos enlaces no instalan <em>cookies</em>{" "}
        mientras se navega por {DOMAIN}. Al hacer clic en ellos, el usuario
        accede a sitios web ajenos a {BUSINESS.legalName}, que se rigen por sus
        propias políticas de privacidad y de <em>cookies</em>.
      </p>
      <p>
        Al no instalarse <em>cookies</em> que requieran consentimiento, este
        sitio web no muestra aviso ni panel de configuración de <em>cookies</em>
        . Si en el futuro se incorporasen servicios que las instalen, esta
        política se actualizará y se solicitará el consentimiento previo del
        usuario.
      </p>

      <h2>
        Cómo gestionar las <em>cookies</em> desde el navegador
      </h2>
      <LegalTable label="Cómo gestionar las cookies desde el navegador">
        <tbody>
          <tr>
            <th scope="row">
              Eliminar las <em>cookies</em> del dispositivo
            </th>
            <td>
              Las <em>cookies</em> que ya están en un dispositivo se pueden
              eliminar borrando el historial del navegador, con lo que se
              suprimen las <em>cookies</em> de todos los sitios web visitados.
              <br />
              Sin embargo, también se puede perder parte de la información
              guardada (por ejemplo, los datos de inicio de sesión o las
              preferencias del sitio web).
            </td>
          </tr>
          <tr>
            <th scope="row">
              Gestionar las <em>cookies</em> específicas del sitio
            </th>
            <td>
              Para tener un control más preciso de las <em>cookies</em>{" "}
              específicas de cada sitio, los usuarios pueden ajustar su
              configuración de privacidad y <em>cookies</em> en el navegador.
            </td>
          </tr>
          <tr>
            <th scope="row">
              Bloquear las <em>cookies</em>
            </th>
            <td>
              Aunque la mayoría de los navegadores modernos se pueden configurar
              para evitar que se instalen <em>cookies</em> en los dispositivos,
              eso puede obligar al ajuste manual de determinadas preferencias
              cada vez que se visite un sitio o página. Además, algunos
              servicios y características pueden no funcionar correctamente (por
              ejemplo, los inicios de sesión con perfil).
            </td>
          </tr>
        </tbody>
      </LegalTable>

      <h2>
        Cómo eliminar las <em>cookies</em> de los navegadores más comunes
      </h2>
      <LegalTable label="Cómo eliminar las cookies de los navegadores más comunes">
        <tbody>
          {BROWSERS.map(({ name, url }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {url}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </LegalTable>
    </LegalPage>
  );
}
