import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Pagina from "../../componenti/Pagina";
import { PIATTI, piatto } from "../../../lib/piatti";

export const dynamicParams = false;
export function generateStaticParams() {
  return PIATTI.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = piatto((await params).slug);
  if (!p) return {};
  return {
    title: `Quante calorie ha ${p.nome.toLowerCase().startsWith("un") ? "" : "una porzione di "}${p.nome}? ${p.kcal} kcal · FotoCalorie`,
    description: `${p.nome}: circa ${p.kcal} kcal per ${p.porzione} (${p.grammi} g), con ${p.proteine} g di proteine, ${p.carboidrati} g di carboidrati e ${p.grassi} g di grassi. Dove si nascondono le calorie e come calcolare il tuo piatto.`,
    alternates: { canonical: `/calorie/${p.slug}` },
  };
}

export default async function SchedaPiatto({ params }: { params: Promise<{ slug: string }> }) {
  const p = piatto((await params).slug);
  if (!p) notFound();
  const per100 = Math.round((p.kcal / p.grammi) * 100);
  const simili = PIATTI.filter((x) => x.categoria === p.categoria && x.slug !== p.slug).slice(0, 6);
  return (
    <Pagina stretta>
      <p className="hint"><a href="/calorie">Calorie dei piatti</a> › {p.categoria}</p>
      <h1>Quante calorie ha {p.nome.toLowerCase()}?</h1>
      <p className="sub">
        Circa <b>{p.kcal} kcal</b> per {p.porzione}, cioè circa {p.grammi} g di piatto pronto ({per100} kcal ogni 100 g).
      </p>
      <table className="tabella">
        <tbody>
          <tr><th>Calorie</th><td>{p.kcal} kcal</td></tr>
          <tr><th>Carboidrati</th><td>{p.carboidrati} g</td></tr>
          <tr><th>Proteine</th><td>{p.proteine} g</td></tr>
          <tr><th>Grassi</th><td>{p.grassi} g</td></tr>
          <tr><th>Porzione</th><td>{p.porzione}</td></tr>
        </tbody>
      </table>
      <h2>Dove si nascondono le calorie</h2>
      <p>{p.consiglio}</p>
      <h2>Su cosa è basato il calcolo</h2>
      <p>Ricetta tradizionale: {p.ricetta}. Valori medi da tabelle di composizione degli alimenti, arrotondati. Il tuo piatto può essere diverso anche del 30%, soprattutto per condimento e dimensione della porzione.</p>
      <div className="scheda" style={{ marginTop: 28 }}>
        <h3 style={{ marginTop: 0 }}>Il tuo piatto è diverso?</h3>
        <p>Fotografalo: FotoCalorie stima la porzione che hai davanti, olio compreso, in 10 secondi. Le prime 5 foto sono gratis.</p>
        <a className="bottone grande" href="/diario">Fotografa il tuo piatto</a>
      </div>
      {simili.length > 0 && (
        <>
          <h2>Altri piatti: {p.categoria.toLowerCase()}</h2>
          <ul className="piatti-lista">
            {simili.map((s) => (
              <li key={s.slug}><a href={`/calorie/${s.slug}`}><span>{s.nome}</span><b>{s.kcal} kcal</b></a></li>
            ))}
          </ul>
        </>
      )}
      <p className="hint" style={{ marginTop: 28 }}>Valori indicativi a scopo informativo, non sostituiscono il parere di un medico o di un nutrizionista.</p>
    </Pagina>
  );
}
