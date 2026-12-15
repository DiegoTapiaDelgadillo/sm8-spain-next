/**
 * Datos del negocio confirmados por Diego (spec 02). Única fuente para metadata,
 * JSON-LD, Footer y Contacto: si cambia algo, se cambia aquí.
 */
export const BUSINESS = {
  name: "SM8 España",
  /** Datos legales (spec 07), de los textos de la gestoría en `docs/textos_legales/`. */
  legalName: "ANDAMIOS SM8, SL",
  taxId: "B72844608",
  /** Correo para ejercer los derechos de protección de datos. */
  privacyEmail: "administracion@sm8.es",
  /**
   * Domicilio social (aviso legal de la gestoría, versión con datos registrales).
   * Es distinto de la dirección de trabajo de Madrid (`address`), que sigue siendo
   * la de contacto, Footer y JSON-LD.
   */
  registeredOffice: "Calle Salvia, 2, nave 13 - 50720 ZARAGOZA (Zaragoza)",
  /** Datos del Registro Mercantil (aviso legal de la gestoría). */
  registry:
    "Inscrita en el Registro Mercantil de Zaragoza, Tomo 4629, Folio 9, Hoja Z-71063",
  url: "https://www.sm8.es",
  email: "info@sm8.es",
  phone: {
    display: "+34 616 74 02 90",
    href: "tel:+34616740290",
  },
  whatsapp: {
    display: "+34 682 41 12 45",
    href: "https://wa.me/34682411245",
  },
  businessHours: {
    hours: "De lunes a viernes, de 8:00 a 18:00 h",
  },
  address: {
    street: "Av. de Manoteras, 38",
    district: "Chamartín",
    postalCode: "28050",
    city: "Madrid",
    region: "Comunidad de Madrid",
    country: "ES",
    /** Formato para mostrar en la web. */
    display: "Av. de Manoteras, 38, Chamartín, 28050 Madrid",
    /** Formato de los textos legales de la gestoría (spec 07). */
    legalDisplay: "Av. de Manoteras, 38 - 28050 MADRID (Madrid)",
  },
  areaServed: "Comunidad de Madrid",
  social: {
    instagram: "https://www.instagram.com/sm8espana",
    facebook: "https://www.facebook.com/sm8espana",
  },
  group: [
    { name: "SM8 México", url: "https://sm8.com.mx" },
    { name: "SM8 Desarrollos", url: "https://www.sm8desarrollos.com.mx/" },
    { name: "Timbrela", url: "https://timbrela.com" },
  ],
  /** Servicios confirmados. No añadir otros sin confirmación. */
  services: [
    "Alquiler de andamios con montaje y desmontaje",
    "Venta del Sistema Multidireccional SM8",
    "Redacción del PMUD",
  ],
} as const;
