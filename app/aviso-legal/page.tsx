import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/Legal/LegalPage/LegalPage";
import { BUSINESS } from "@/lib/business";
import { LEGAL_PAGES } from "@/lib/legal/routes";
import { SEO } from "@/lib/seo/seo";

/**
 * Aviso legal (spec 07). Texto literal de `docs/textos_legales/ANDAMIOS_SM8_SL_Aviso_Legal.pdf`
 * (gestoría RBP Informes): no se reescribe; cualquier cambio lo hace la gestoría.
 */

const PAGE = LEGAL_PAGES.legalNotice;
const TITLE = `${PAGE.name} | ${BUSINESS.name}`;
const DESCRIPTION = `Aviso legal de ${BUSINESS.legalName} (${BUSINESS.name}): datos identificativos, propiedad intelectual, responsabilidades y ley aplicable.`;

/** Dominio sin protocolo (`www.sm8.es`), como lo escribe el texto legal. */
const DOMAIN = new URL(BUSINESS.url).host;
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

/** Teléfono tal como lo escribe el texto legal (sin prefijo); el enlace usa `BUSINESS.phone.href`. */
const LEGAL_PHONE = "616 74 02 90";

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

const MailInfo = () => (
  <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
);

export default function Page() {
  return (
    <LegalPage title={PAGE.name}>
      <p>
        <strong>
          Ley de los Servicios de la Sociedad de la Información (LSSI)
        </strong>
      </p>
      <p>
        {BUSINESS.legalName}, responsable del sitio web, en adelante, el
        RESPONSABLE, pone a disposición de los usuarios el presente documento,
        con el que pretende dar cumplimiento a las obligaciones dispuestas en la
        Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSICE), BOE n.º 166, así como
        informar a todos los usuarios del sitio web respecto a cuáles son las
        condiciones de uso.
      </p>
      <p>
        Toda persona que acceda a este sitio web asume el papel de usuario,
        comprometiéndose a la observancia y cumplimiento riguroso de las
        disposiciones aquí dispuestas, así como a cualquier otra disposición
        legal que fuera de aplicación.
      </p>
      <p>
        {BUSINESS.legalName} se reserva el derecho de modificar cualquier tipo
        de información que pudiera aparecer en el sitio web, sin que exista
        obligación de preavisar o poner en conocimiento de los usuarios dichas
        modificaciones, entendiéndose como suficiente la publicación en el sitio
        web de {BUSINESS.legalName}.
      </p>

      <h2>1. Datos identificativos</h2>
      <p>
        Nombre de dominio: {DOMAIN}
        <br />
        Nombre comercial: SM8 ESPAÑA
        <br />
        Denominación social: {BUSINESS.legalName}
        <br />
        NIF: {BUSINESS.taxId}
        <br />
        Domicilio social: {BUSINESS.registeredOffice}
        <br />
        Datos registrales: {BUSINESS.registry}
        <br />
        Teléfono: <a href={BUSINESS.phone.href}>{LEGAL_PHONE}</a>
        <br />
        E-mail: <MailInfo />
      </p>

      <h2>2. Derechos de propiedad intelectual e industrial</h2>
      <p>
        El sitio web, incluyendo a título enunciativo, pero no limitativo, su
        programación, edición, compilación y demás elementos necesarios para su
        funcionamiento, los diseños, logotipos, texto y/o gráficos, son
        propiedad del RESPONSABLE o, si es el caso, dispone de licencia o
        autorización expresa por parte de los autores. Todos los contenidos del
        sitio web se encuentran debidamente protegidos por la normativa de
        propiedad intelectual e industrial.
      </p>
      <p>
        Independientemente de la finalidad para la que fueran destinados, la
        reproducción total o parcial, uso, explotación, distribución y
        comercialización requiere en todo caso la autorización escrita previa
        por parte del RESPONSABLE. Cualquier uso no autorizado previamente se
        considera un incumplimiento grave de los derechos de propiedad
        intelectual o industrial del autor.
      </p>
      <p>
        Los diseños, logotipos, texto y/o gráficos ajenos al RESPONSABLE y que
        pudieran aparecer en el sitio web pertenecen a sus respectivos
        propietarios, siendo ellos mismos responsables de cualquier posible
        controversia que pudiera suscitarse respecto a los mismos. El
        RESPONSABLE autoriza expresamente a que terceros puedan redirigir
        directamente a los contenidos concretos del sitio web, y en todo caso
        redirigir al sitio web principal de {DOMAIN}.
      </p>
      <p>
        El RESPONSABLE reconoce a favor de sus titulares los correspondientes
        derechos de propiedad intelectual e industrial, no implicando su sola
        mención o aparición en el sitio web la existencia de derechos o
        responsabilidad alguna sobre los mismos, como tampoco respaldo,
        patrocinio o recomendación por parte del mismo.
      </p>
      <p>
        Para realizar cualquier tipo de observación respecto a posibles
        incumplimientos de los derechos de propiedad intelectual o industrial,
        así como sobre cualquiera de los contenidos del sitio web, puede hacerlo
        a través del correo electrónico <MailInfo />.
      </p>

      <h2>3. Exención de responsabilidades</h2>
      <p>
        El RESPONSABLE se exime de cualquier tipo de responsabilidad derivada de
        la información publicada en su sitio web siempre que no tenga
        conocimiento efectivo de que esta información haya sido manipulada o
        introducida por un tercero ajeno al mismo o, si lo tiene, haya actuado
        con diligencia para retirar los datos o hacer imposible el acceso a
        ellos.
      </p>

      <h3>Uso de cookies</h3>
      <p>
        Este sitio web no utiliza cookies propias ni de terceros. Puede
        consultar más información en nuestra{" "}
        <strong>
          <Link href={LEGAL_PAGES.cookies.href}>Política de cookies</Link>
        </strong>
        .
      </p>

      <h3>Política de enlaces</h3>
      <p>
        Desde el sitio web, es posible que se redirija a contenidos de terceros
        sitios web, como WhatsApp, Facebook o Instagram. Dado que el RESPONSABLE
        no puede controlar siempre los contenidos introducidos por terceros en
        sus respectivos sitios web, no asume ningún tipo de responsabilidad
        respecto a dichos contenidos. En todo caso, procederá a la retirada
        inmediata de cualquier contenido que pudiera contravenir la legislación
        nacional o internacional, la moral o el orden público, procediendo a la
        retirada inmediata de la redirección a dicho sitio web, poniendo en
        conocimiento de las autoridades competentes el contenido en cuestión.
      </p>
      <p>
        El RESPONSABLE no se hace responsable de la información y contenidos
        almacenados, a título enunciativo, pero no limitativo, en foros, chats,
        generadores de blogs, comentarios, redes sociales o cualquier otro medio
        que permita a terceros publicar contenidos de forma independiente en la
        página web del RESPONSABLE. Sin embargo, y en cumplimiento de lo
        dispuesto en los artículos 11 y 16 de la LSSICE, se pone a disposición
        de todos los usuarios, autoridades y fuerzas de seguridad, colaborando
        de forma activa en la retirada o, en su caso, bloqueo de todos aquellos
        contenidos que puedan afectar o contravenir la legislación nacional o
        internacional, los derechos de terceros o la moral y el orden público.
        En caso de que el usuario considere que existe en el sitio web algún
        contenido que pudiera ser susceptible de esta clasificación, se ruega lo
        notifique de forma inmediata a <MailInfo />.
      </p>
      <p>
        Este sitio web se ha revisado y probado para que funcione correctamente.
        No obstante, el RESPONSABLE no descarta la posibilidad de que existan
        ciertos errores de programación, o que acontezcan causas de fuerza
        mayor, catástrofes naturales, huelgas o circunstancias semejantes que
        hagan imposible el acceso a la página web.
      </p>

      <h3>Direcciones IP</h3>
      <p>
        El proveedor de alojamiento del sitio web registra de manera automática
        la dirección IP y otros datos técnicos de la conexión del usuario, con
        la única finalidad de garantizar la seguridad y el correcto
        funcionamiento del sitio web. Puede consultar cómo se tratan estos datos
        en nuestra{" "}
        <strong>
          <Link href={LEGAL_PAGES.privacy.href}>Política de privacidad</Link>
        </strong>
        .
      </p>

      <h2>4. Protección de datos personales</h2>
      <p>
        El tratamiento de los datos personales que el usuario facilite a través
        del sitio web se rige por nuestra{" "}
        <strong>
          <Link href={LEGAL_PAGES.privacy.href}>Política de privacidad</Link>
        </strong>
        .
      </p>

      <h2>5. Ley aplicable y jurisdicción</h2>
      <p>
        Para la resolución de todas las controversias o cuestiones relacionadas
        con el presente sitio web o con las actividades en él desarrolladas,
        será de aplicación la legislación española, a la que se someten
        expresamente las partes, siendo competentes para la resolución de todos
        los conflictos derivados o relacionados con su uso los Juzgados y
        Tribunales del domicilio del USUARIO o del lugar del cumplimiento de la
        obligación.
      </p>
    </LegalPage>
  );
}
