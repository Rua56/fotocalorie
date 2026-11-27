import type { Metadata } from "next";
import Pagina from "../componenti/Pagina";
import { CATEGORIE, PIATTI } from "../../lib/piatti";

export const metadata: Metadata = {
  title: "Calorie dei piatti italiani: tabella per porzione · FotoCalorie",
  description: "Quante calorie hanno carbonara, pizza, lasagne, piadina, arancino, tiramisù e altri piatti italiani, per una porzione vera, con proteine, carboidrati e grassi.",
  alternates: { canonical: "/calorie" },
};

export default function Calorie() {
  return (
    <Pagina stretta>
      <h1>Calorie dei piatti italiani, porzione per porzione</h1>
      <p className="sub">Valori indicativi per la porzione che si mangia davvero, non per 100 grammi. Per il tuo piatto, fotografalo.</p>
      {CATEGORIE.map((c) => {
        const piatti = PIATTI.filter((p) => p.categoria === c);
        if (!piatti.length) return null;
        return (
          <section key={c}>
            <h2>{c}</h2>
            <ul className="piatti-lista">
              {piatti.map((p) => (
                <li key={p.slug}><a href={`/calorie/${p.slug}`}><span>{p.nome}</span><b>{p.kcal} kcal</b></a></li>
              ))}
            </ul>
          </section>
        );
      })}
      <p style={{ marginTop: 32 }}><a className="bottone grande" href="/diario">Calcola il tuo piatto con una foto</a></p>
    </Pagina>
  );
}
