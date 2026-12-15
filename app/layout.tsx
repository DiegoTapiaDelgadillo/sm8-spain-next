import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/shared/Navbar/Navbar";
import { Montserrat, Mona_Sans } from "next/font/google";
import { Footer } from "@/components/shared/Footer/Footer";
import { BUSINESS } from "@/lib/business";
import { SEO } from "@/lib/seo/seo";
import { RevealObserver } from "@/components/shared/Motion/RevealObserver";
import { SmoothScroll } from "@/components/shared/Motion/SmoothScroll";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Red de seguridad del revelado (spec 05): si a los 3 s `RevealObserver` no ha marcado
 * `data-reveal-ready` (JS caído o sin hidratar), se revela todo. Va en línea porque debe
 * funcionar aunque no cargue ningún bundle.
 */
const REVEAL_SAFETY = `setTimeout(function(){var d=document.documentElement;if(!d.hasAttribute("data-reveal-ready"))d.setAttribute("data-reveal-all","")},3000)`;

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: SEO.title,
  description: SEO.description,
  applicationName: BUSINESS.name,
  category: "construcción",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: BUSINESS.name,
    url: "/",
    title: SEO.title,
    description: SEO.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
});

const dm_sans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

// `/#id` (no `#id`): funcionan también desde las páginas legales. En la landing,
// `SmoothScroll` los trata como anclas de la misma página (scroll suave, sin recarga).
const links = [
  { href: "/#inicio", text: "Inicio" },
  { href: "/#andamios", text: "Andamios" },
  { href: "/#proyectos", text: "Proyectos" },
  { href: "/#certificaciones", text: "Certificaciones" },
  { href: "/#contacto", text: "Contacto" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // `suppressHydrationWarning`: el script de abajo, `RevealObserver` y Lenis añaden atributos
    // y clases a <html> (`data-reveal-*`, `lenis`) que no están en el HTML del servidor.
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${dm_sans.variable}`}
      suppressHydrationWarning
    >
      <body className=" bg-black">
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SAFETY }} />
        <Navbar links={links} />
        <main>{children}</main>
        <Footer links={links} />
        <RevealObserver />
        <SmoothScroll />
        {/* Vercel Web Analytics (visitas, sin cookies) y Speed Insights (Core Web Vitals reales).
            Solo envían datos desplegados en Vercel (producción y preview); en local no. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
