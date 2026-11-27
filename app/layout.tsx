import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";

const testo = Figtree({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const titoli = Fraunces({ subsets: ["latin"], variable: "--font-titoli", display: "swap", weight: ["600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITO_URL ?? "https://fotocalorie.vercel.app"),
  title: "FotoCalorie: conta le calorie con una foto, in italiano",
  description:
    "Fotografa il piatto e scopri calorie, proteine, carboidrati e grassi in pochi secondi. L'AI conosce la cucina italiana: carbonara, pizza, piadina, arancini. Diario sul telefono, 5 foto gratis.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "it_IT", siteName: "FotoCalorie" },
  appleWebApp: { capable: true, title: "FotoCalorie", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#fbf7ef", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${testo.variable} ${titoli.variable}`}>
      <body>{children}</body>
    </html>
  );
}
