# 07 · Textos legales (aviso legal, privacidad, cookies y cláusula del formulario)

- **Estado:** Terminado (pendiente: prueba de BotID en preview y consultas a la gestoría)
- **Fecha:** 14/12/2026
- **Rama:** `feat/avisos`
- **Solicitado por:** Diego

## 1. Objetivo

Publicar en la web los textos legales que ha preparado la gestoría (RBP Informes) para ANDAMIOS SM8, SL, enlazarlos desde el sitio y adaptar el formulario de contacto a la cláusula informativa de doble capa (art. 11 LOPDGDD), para cerrar la parte legal antes del despliegue.

## 2. Requisitos

- Fuentes (no se modifican, se transcriben literalmente): `docs/textos_legales/`
  - `ANDAMIOS_SM8_SL_Aviso_Legal.pdf`
  - `ANDAMIOS_SM8_SL-Politica_de_privacidad.pdf`
  - `ANDAMIOS_SM8_SL-Politica_de_cookies.pdf`
  - `ANDAMIOS_SM8_SL-Clausula_informativa_formulario_web.pdf`
- **Tres páginas nuevas** (Server Components estáticos):
  - `/aviso-legal`
  - `/politica-de-privacidad`
  - `/politica-de-cookies`
- **Texto literal** de los PDF: mismo orden, títulos, negritas y listas. Se respeta el "usted" del texto legal aunque el resto de la web tutee (no se reescribe texto legal). Fecha "Última actualización: 11 de diciembre de 2026".
- Los enlaces internos que mencionan los textos ("Política de privacidad", "Política de cookies") enlazan a su página. `www.aepd.es` y los enlaces de ayuda de los navegadores son enlaces externos.
- **Datos registrales** del aviso legal: **pendiente**. Se deja la fila con un texto marcado como pendiente y una constante `REGISTRY` en `lib/business.ts` con `null`; mientras sea `null`, la fila no se muestra y queda en "Pendientes" de `CLAUDE.md`. **No publicar en producción hasta tenerlo.**
- **Formulario de contacto** (cláusula, 1ª capa):
  - **Se quita la casilla de privacidad** (el documento indica que no debe haber «Acepto…»): fuera de `Form`, del esquema zod (`privacy`), del endpoint y del esqueleto.
  - Junto al botón Enviar se muestra la cláusula literal: **Protección de datos personales** · **Responsable:** ANDAMIOS SM8, SL. **Finalidad:** atender su consulta o solicitud de presupuesto. **Derechos:** puede ejercer sus derechos de acceso, rectificación, supresión y demás derechos que le asisten. Más información en nuestra [política de privacidad](/politica-de-privacidad).
  - **Asteriscos**: los 4 campos llevan `*` en la etiqueta (`aria-hidden`, porque ya tienen `aria-required`) y una línea "\* Campos obligatorios" al inicio del formulario.
- **Footer**: en la franja inferior, junto al copyright, enlaces "Aviso legal", "Política de privacidad" y "Política de cookies".
- **Navegación desde las páginas legales**: Navbar y Footer siguen en el layout raíz. Sus enlaces pasan de `#inicio` a `/#inicio` (etc.) para que funcionen desde cualquier ruta; en la landing se sigue haciendo el scroll suave sin recargar.
- **Datos del negocio** en `lib/business.ts` (única fuente): denominación social `ANDAMIOS SM8, SL`, NIF `B72844608`, email de privacidad `administracion@sm8.es`, `REGISTRY` (pendiente). Las páginas los leen de ahí.
- **SEO**: cada página con su `title`, `description` y `alternates.canonical`; indexables (`index, follow`) y en `app/sitemap.ts` con prioridad baja (0,3, `yearly`). Un solo `h1` por página.
- Diseño: tema oscuro, columna de lectura (`max-w-3xl`), `h1` + `h2`/`h3` con la tipografía de la web, texto `neutral-300/400`, enlaces en `yellow-400` subrayados. Mobile-first. Revelado solo con `data-reveal` (sin JS propio).
- Fuera de alcance:
  - Banner o panel de cookies (los textos dicen que no se instalan cookies).
  - Casilla de comunicaciones comerciales.
  - Cambios en el texto legal (cualquier ajuste lo hace la gestoría).
  - Redirección de la URL vieja `/#/contacto` (es un hash: no llega al servidor).

## 3. Preguntas y respuestas

- **P:** El aviso legal tiene "[COMPLETAR: Registro Mercantil…]". ¿Qué hacemos?
  **R:** Dejarlo pendiente y marcado; no se publica hasta tenerlo.
- **P:** La cláusula dice que no haya casilla «Acepto…». ¿Quitamos la casilla actual?
  **R:** Sí, se quita y se pone la cláusula junto al botón.
- **P:** La política habla de campos marcados con `*`. ¿Se añaden?
  **R:** Sí, con la leyenda "\* Campos obligatorios".
- **P:** Los textos no nombran Vercel Web Analytics / Speed Insights, Vercel BotID ni Resend (EE. UU.). ¿Qué hacemos?
  **R:** Publicar los textos tal cual y dejar una nota para que Diego lo confirme con RBP Informes. En QA se comprueba en el navegador que la web no crea ninguna cookie (incluido BotID al enviar el formulario).

## 4. Estado actual

- Solo existe la landing (`app/page.tsx`); no hay páginas legales.
- `components/shared/Forms/Form/Form.tsx` pinta una casilla obligatoria "He leído y acepto la Política de Privacidad…" sin enlace (spec 03, pendiente de la política).
- `lib/contact/schema.ts`: `privacy: z.literal(true)`; tipos `ContactFormValues`, `ContactPayload` y `ContactFieldErrors` la incluyen/omiten.
- `app/api/contact/route.tsx` valida `privacy` y no la manda en los correos.
- `ContactForm` tiene `privacy` en valores iniciales, orden de foco y props de `Form`.
- `ContactFormSkeleton` reserva el alto del texto de la casilla.
- Etiquetas de `InputText`, `TextArea` y `PhoneInput` sin asterisco.
- `Footer`: franja inferior solo con el copyright.
- Navbar/Footer usan `#ancla`; `Navbar.navigateTo` y `useActiveSection` quitan el `#` inicial. `SmoothScroll` solo intercepta anclas de la misma página.
- `lib/business.ts` sin denominación social, NIF ni email de privacidad.

## 5. Análisis de impacto

- **Archivos que se modifican:**
  - `lib/business.ts` (datos legales), `lib/contact/schema.ts` (sin `privacy`), `app/api/contact/route.tsx`
  - `components/shared/Forms/Form/Form.tsx`, `types/shared/forms/form.ts` (fuera `privacyChecked`, `onPrivacyChange`, `privacyError`; entra la cláusula)
  - `components/shared/Forms/Inputs/InputText`, `TextArea`, `PhoneInput` (asterisco si `required`)
  - `components/Contact/ContactForm/ContactForm.tsx`, `components/Contact/ContactFormSkeleton/ContactFormSkeleton.tsx`
  - `components/shared/Footer/Footer.tsx`, `components/shared/Navbar/Navbar.tsx`, `components/shared/Navbar/useActiveSection.ts` (aceptar `/#id`), `app/layout.tsx` (`links` con `/#`)
  - `app/sitemap.ts`
- **Archivos nuevos:**
  - `app/aviso-legal/page.tsx`, `app/politica-de-privacidad/page.tsx`, `app/politica-de-cookies/page.tsx`
  - `components/Legal/LegalPage/LegalPage.tsx` (envoltorio común: `h1`, fecha, columna de lectura, estilos de `h2`/`h3`/listas/tablas/enlaces)
  - `lib/legal/routes.ts` (rutas y nombres de las tres páginas, compartidos por Footer, cláusula y sitemap)
  - `types/legal/legalPageProps.ts`
- **Se reutiliza:** `Section`, `Enlance` (enlaces del footer), `BUSINESS`, `data-reveal`, `next/link` para enlaces internos.
- **Riesgos de rotura:**
  - Cambiar hrefs a `/#…` afecta al scrollspy, al foco de `navigateTo` y a `SmoothScroll`: se normaliza el id con una función común y se prueba en la landing (scroll suave sin recarga) y desde una página legal (navega a la landing y baja a la sección).
  - Quitar `privacy` del esquema afecta cliente y servidor a la vez: un cliente viejo en caché que mande `privacy` no debe romper (zod ignora claves de más en `z.object`).
  - `ContactFormSkeleton` debe seguir midiendo lo mismo que el formulario: se reemplaza el texto de la casilla por la cláusula y la leyenda.
  - Los JSON-LD y la metadata de la landing no cambian (las páginas legales tienen su propia metadata con `canonical` propio).

## 6. Plan de implementación

### Fase 1 · Datos y servidor — `nextjs-platform-engineer`
- [x] 1.1 `lib/business.ts`: `legalName`, `taxId`, `privacyEmail`, `registry: null` (con comentario de pendiente).
- [x] 1.2 `lib/legal/routes.ts` con las tres rutas y sus nombres.
- [x] 1.3 `lib/contact/schema.ts`: quitar `privacy` y simplificar los tipos.
- [x] 1.4 `app/api/contact/route.tsx`: quitar la referencia a `privacy`.
- [x] 1.5 `app/sitemap.ts`: añadir las tres páginas (0,3, `yearly`, `LAST_MODIFIED` legal `2026-12-11`).
- **Resultado esperado:** esquema y endpoint sin casilla; datos legales en una sola fuente.
- [x] Fase 1 verificada por el Lead

### Fase 2 · Piezas compartidas — `ui-system-engineer`
- [x] 2.1 `Form`: quitar la casilla; añadir la cláusula de 1ª capa (texto literal, `text-xs text-neutral-400`, enlace a la política con `next/link`) entre los campos y el botón.
- [x] 2.2 Asterisco `aria-hidden` en etiquetas con `required` (`InputText`, `TextArea`, `PhoneInput`).
- [x] 2.3 `Footer`: enlaces legales en la franja inferior (fila en escritorio, apilados en móvil).
- [x] 2.4 Navbar/`useActiveSection`/`layout.tsx`: enlaces `/#id` funcionando en la landing y desde otras rutas.
- [x] 2.5 `LegalPage` + tipos.
- **Resultado esperado:** piezas listas sin romper la landing.
- [x] Fase 2 verificada por el Lead

### Fase 3 · Formulario — `sections-engineer`
- [x] 3.1 `ContactForm`: quitar `privacy` (valores, orden de foco, props) y añadir "\* Campos obligatorios".
- [x] 3.2 `ContactFormSkeleton`: misma estructura nueva (leyenda + cláusula invisible en lugar de la casilla).
- **Resultado esperado:** formulario y esqueleto alineados.
- [x] Fase 3 verificada por el Lead

### Fase 4 · Páginas legales — `content-seo-specialist`
- [x] 4.1 `app/aviso-legal/page.tsx` con el texto literal (datos identificativos desde `BUSINESS`; fila registral oculta mientras `registry` sea `null`).
- [x] 4.2 `app/politica-de-privacidad/page.tsx` con el texto literal.
- [x] 4.3 `app/politica-de-cookies/page.tsx` con el texto literal, incluidas las tablas (gestión desde el navegador y enlaces de navegadores) en HTML accesible (`<table>` con `<th scope>`; en móvil, scroll horizontal o apilado).
- [x] 4.4 Metadata por página (`title`, `description`, `canonical`, Open Graph).
- [x] 4.5 Comparar las tres páginas con los PDF, párrafo a párrafo.
- **Resultado esperado:** textos idénticos a los PDF, con un `h1` por página.
- [x] Fase 4 verificada por el Lead

### Fase 5 · Revisión QA — `qa-a11y-reviewer`
- [x] Lint, typecheck y build sin errores
- [x] Accesibilidad WCAG 2.2 AA (encabezados, tablas, contraste de la cláusula, enlaces)
- [x] Responsive en móvil (375px), tablet (768px) y escritorio (1280px+)
- [x] Contenido en español de España y fiel a los PDF
- [x] Navegación: anclas en la landing (scroll suave) y desde páginas legales; scrollspy
- [ ] DevTools → Application → Cookies vacío en la landing, en las páginas legales y tras enviar el formulario (BotID) — **parcial**: sin cookies ni `Set-Cookie` en `/`, en las tres páginas legales ni en `POST /api/contact` (local), y el paquete `botid` 1.5.12 no usa cookies; falta un envío real en un preview de Vercel (en local BotID no puede verificar)
- [x] El esqueleto del formulario no mueve el contenido al cargar el real
- **Resultado esperado:** veredicto ✅ o ⚠️ sin bloqueantes
- [x] Revisión QA verificada por el Lead

### Cierre — Frontend Lead
- [x] `npm run lint` sin errores
- [x] `npm run build` sin errores
- [x] Errores encontrados (si los hubo) reportados, corregidos y anotados en "Errores de lint y build aprendidos" de `CLAUDE.md`
- [x] Resumen final escrito
- [x] `CLAUDE.md` actualizado (rutas legales, datos legales, quitar el pendiente del aviso de privacidad, añadir pendiente de datos registrales y nota para RBP Informes; el spec de responsive pasa a `08`)
- [x] Resumen enviado a Diego

## 7. Cambios sobre el plan

- **Fase 1:** el endpoint nunca leía `privacy` (solo se validaba en zod), así que en `route.tsx` solo cambia el comentario. Se elimina el tipo `ContactSchemaOutput` (igual que `ContactPayload`).
- **Fase 2:**
  - `Section` gana `variant?: "default" | "page"` (`page`: sin borde y con `pt-28 sm:pt-32 lg:pt-40` para la navbar fija); las secciones actuales no cambian.
  - Nuevo `components/shared/Navbar/sectionId.ts` (`sectionIdFromHref`; `HOME_HREF` y `CONTACT_HREF` viven en `Navbar.tsx`) y `components/shared/Enlace/enlaceClasses.ts` (estilos de `Enlance` compartidos con los enlaces legales del Footer).
  - `components/Legal/LegalTable/LegalTable.tsx` además de `LegalPage`.
  - `SmoothScroll` escucha los clics siempre (no solo con Lenis) para que `/#id` desde `/?utm…` no recargue la página.
  - Navbar y menú del Footer siguen siendo `<a>` (no `next/link`) para no perder el scroll suave de Lenis; desde una página legal, `/#id` carga la landing de nuevo y `alignInitialHash` coloca el ancla.
  - `CheckBox` queda sin uso (luego Diego pidió borrarlo).
- **Fase 3:** la leyenda "\* Campos obligatorios" lleva el `*` `aria-hidden` (el lector lee "Campos obligatorios"; cada campo ya tiene `aria-required`). El `<form>` tiene 7 hijos: la cláusula y el botón entran a la vez en el escalonado (máx. 6).
- **Fase 4:**
  - Al redefinir `openGraph` en una página, Next no hereda la imagen de `app/opengraph-image.tsx`: cada página la enlaza a mano (Open Graph y Twitter) y repite `type`, `locale` y `siteName`. Títulos absolutos `"{Nombre} | SM8 España"`.
  - Enlace de Chrome en la política de cookies: `http://` → `https://` (mismo destino).
  - Tablas de cookies solo con `tbody` y `th scope="row"` (el PDF no tiene cabeceras de columna).
  - El Lead añadió `BUSINESS.address.legalDisplay` ("Av. de Manoteras, 38 - 28050 MADRID (Madrid)") para no repetir el domicilio en las tres páginas.
- **QA (⚠️ sin bloqueantes), correcciones del Lead:**
  - Las URL de la tabla de navegadores desbordaban a 375 px (`break-words` no reduce el ancho mínimo de una celda): ahora `[&_a]:[overflow-wrap:anywhere]` en `LegalPage`, y la tabla cabe.
  - `LegalTable`: sin `role="region"`/`tabIndex` (ya no se desplaza; evitaba paradas de tabulador vacías) y nombre accesible en un `<caption className="sr-only">` en lugar de un `aria-label` duplicado.
  - Comentario de `menuTransition` recolocado en `Navbar.tsx`; `nav aria-label="Textos legales"` en el Footer.
  - Quedan como sugerencias: enlaces legales del footer de 17 px de alto (cumplen 2.5.8 por espaciado; revisar en el spec de responsive) y aviso `sr-only` de "se abre en una pestaña nueva" en los enlaces externos (pasa en toda la web).

- **Tras el cierre (decisiones de Diego):** se borran `CheckBox`, su tipo y el icono `CheckSvg` (sin uso); `docs/textos_legales/` queda fuera de git (`.gitignore`); los títulos de las páginas legales pasan de MAYÚSCULAS a minúscula normal (mismo texto; "cookies" en cursiva como en el cuerpo).
- **Revisión ortográfica de toda la web (petición de Diego):**
  - Texto propio: horario "De lunes a viernes, de 8:00 a 18:00 h"; dirección "Av. de Manoteras, 38"; espacio sobrante en la FAQ de zonas; "Ej.:" en los ejemplos del formulario; "Contactar con el cliente" y "Correo electrónico" en `EmailInfo`; punto final en las cuatro descripciones de Certificaciones; `alt` descriptivos en `lona.webp` y `manual.png`.
  - Contenido (decisión de Diego): las licencias y permisos los tramita el cliente; SM8 redacta el PMUD. Se unifican hero, Certificaciones (tarjeta "PMUD"), `lib/seo/seo.ts`, `BUSINESS.services` ("Redacción del PMUD") y la FAQ de permisos.
  - Ficha técnica: abre un visor (publuu), así que "Ver ficha técnica" / "Consulta la ficha técnica" en lugar de "Descargar"/"Solicita".
  - Textos legales, erratas evidentes sin cambiar el sentido: "en adelante, el RESPONSABLE", "BOE n.º", comas de "a título enunciativo, pero no limitativo," y entre sujeto y verbo, "o con las actividades", "o del lugar" (aviso legal); "Conforme a", inciso "similares, tales como" con *local shared objects* y *flash cookies* en cursiva, "web" en minúscula, "aplicaciones o plataformas", "frecuencia con la que", "servicios", "a través de", "preferencias del sitio web", punto final en los recuadros y *cookies* siempre en cursiva (política de cookies).
  - Pendiente de consultar con la gestoría: "campos restantes" en la política de privacidad.
- **Aviso legal v2 (15/12/2026):** la gestoría envía el aviso legal con los datos registrales («Inscrita en el Registro Mercantil de Zaragoza, Tomo 4629, Folio 9, Hoja Z-71063») y un domicilio social nuevo («Calle Salvia, 2, nave 13 - 50720 ZARAGOZA (Zaragoza)»). Se añaden `BUSINESS.registeredOffice` y `BUSINESS.registry`, y la fila registral se muestra siempre. La dirección de Madrid sigue siendo la de contacto; la política de privacidad sigue diciendo «domicilio en Av. de Manoteras» (pendiente de confirmar con la gestoría).
- **Limpieza antes de publicar (15/12/2026, petición de Diego):** se borran los recursos de `public/` sin uso: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` (plantilla de create-next-app), `img/image.webp`, `img/image2.webp` y `img/logoAzul.webp` (el correo usa `img/email/logo-azul.png`). Diego recortó `public/img/email/lona.jpg` a 768 × 255: en `EmailContact` el banner pasa a `width={600} height={199}` (Outlook de escritorio respeta el atributo `height` e ignora `h-auto`; con 300 se habría deformado).

## 8. Resumen final

**Qué se hizo**
- Tres páginas legales estáticas con el texto literal de la gestoría: `app/aviso-legal`, `app/politica-de-privacidad` y `app/politica-de-cookies`, montadas con `components/Legal/LegalPage` (único `h1`, fecha de actualización y estilos de prosa para HTML sin clases) y `components/Legal/LegalTable`. Metadata propia (title absoluto, canonical, Open Graph con imagen) y en el sitemap (0,3, `yearly`, 11/12/2026).
- Formulario de contacto según la cláusula de doble capa: sin casilla de privacidad (fuera de `Form`, del esquema zod y del esqueleto); cláusula informativa literal junto al botón con enlace a la política; asterisco `aria-hidden` en los cuatro campos y leyenda "\* Campos obligatorios". `ContactFormSkeleton` medido igual que el formulario a 320/375/768/1280 px.
- Footer con `nav` "Textos legales" (aviso legal, privacidad, cookies) junto al copyright.
- Navbar/Footer con enlaces `/#id` (funcionan desde cualquier ruta); `sectionIdFromHref` común; `SmoothScroll` escucha siempre para no recargar con `/?query`.
- `lib/business.ts`: `legalName`, `taxId`, `privacyEmail`, `address.legalDisplay` y `registry` (`null`, pendiente). `lib/legal/routes.ts`: `LEGAL_PAGES` y `LEGAL_LAST_UPDATED`.
- `npm run lint` (0 errores, 2 avisos previos) y `npm run build` correctos; las tres rutas salen estáticas.

**Pendientes**
- Confirmar con RBP Informes que los textos cubren Vercel Web Analytics/Speed Insights (sin cookies), Vercel BotID y Resend (EE. UU.).
- Probar un envío en un preview de Vercel y comprobar que BotID no crea cookies.
