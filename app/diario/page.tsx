import type { Metadata } from "next";
import Diario from "../componenti/Diario";
import Logo from "../componenti/Logo";

export const metadata: Metadata = {
  title: "Il tuo diario · FotoCalorie",
  description: "Fotografa i pasti e tieni il conto di calorie, proteine, carboidrati e grassi. Il diario resta sul tuo telefono.",
  alternates: { canonical: "/diario" },
  robots: { index: false },
};

export default function PaginaDiario() {
  return (
    <main className="app">
      <div className="app-testa">
        <a href="/" className="logo" translate="no" style={{ fontSize: 20 }}>
          <Logo size={26} /> FotoCalorie
        </a>
      </div>
      <Diario />
    </main>
  );
}
