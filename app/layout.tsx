import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

// Un solo carattere per tutto il sito: grottesco con un po' di carattere, cifre tabulari negli scontrini.
const testo = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-ui", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITO_URL ?? "https://fotocalorie.vercel.app"),
  title: "FotoCalorie: conta le calorie con una foto, in italiano",
  description:
    "Fotografa il piatto e scopri calorie, proteine, carboidrati e grassi in pochi secondi. L'AI conosce la cucina italiana: carbonara, pizza, piadina, arancini. Diario sul telefono, 5 foto gratis.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "it_IT", siteName: "FotoCalorie" },
  appleWebApp: { capable: true, title: "FotoCalorie", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#f1f0e8", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={testo.variable}>
      <body>{children}</body>
    </html>
  );
}
