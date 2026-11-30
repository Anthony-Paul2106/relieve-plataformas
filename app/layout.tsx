import type { Metadata } from "next";
import { GoogleAnalytics } from "./components/google-analytics";
import { ServiceStructuredData } from "./components/service-structured-data";
import { getSiteUrl } from "./lib/site-config";
import "./globals.css";

const siteUrl = getSiteUrl();
const title = "Alquiler de plataformas elevadoras en Arequipa | ELEVA";
const description =
  "Consulta opciones de alquiler de plataformas elevadoras en Arequipa. Indica el tipo de trabajo, la ubicación y la fecha para revisar disponibilidad y condiciones.";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title,
  description,
  alternates: siteUrl ? { canonical: new URL("/", siteUrl).toString() } : undefined,
  openGraph: {
    title,
    description,
    locale: "es_PE",
    type: "website",
    ...(siteUrl
      ? {
          url: new URL("/", siteUrl).toString(),
          images: [
            {
              url: new URL("/images/hero.webp", siteUrl).toString(),
              alt: "Imagen ilustrativa de una plataforma elevadora articulada junto a una fachada.",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    ...(siteUrl
      ? {
          images: [
            {
              url: new URL("/images/hero.webp", siteUrl).toString(),
            alt: "Imagen ilustrativa de una plataforma elevadora articulada junto a una fachada.",
            },
          ],
        }
      : {}),
  },
  robots: { index: true, follow: true },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>
        <GoogleAnalytics />
        <ServiceStructuredData />
        {children}
      </body>
    </html>
  );
}
