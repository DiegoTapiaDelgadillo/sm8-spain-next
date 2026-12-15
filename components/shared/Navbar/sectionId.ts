/**
 * Id de sección de un enlace a ancla: lo que va tras `#` (`/#andamios` y `#andamios` → `andamios`).
 * Sin `#` devuelve el texto tal cual, así que también acepta un id ya limpio.
 * Lo usan la Navbar (foco al navegar, enlace activo) y `useActiveSection`.
 */
export const sectionIdFromHref = (href: string) => href.slice(href.indexOf("#") + 1);
