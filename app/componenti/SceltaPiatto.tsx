"use client";

import { useState } from "react";
import { SCONTRINI, totale } from "../../lib/scontrini";
import Scontrino from "./Scontrino";
import Foto from "./Foto";

const PORZIONI = [
  { nome: "Piccola", x: 0.7 },
  { nome: "Normale", x: 1 },
  { nome: "Abbondante", x: 1.35 },
];
const arrotonda = (n: number) => Math.round(n / 5) * 5;

// La cosa viva della home: scegli il piatto e la porzione, lo scontrino si ristampa con i conti veri delle schede.
export default function SceltaPiatto() {
  const [scelto, setScelto] = useState(1);
  const [porzione, setPorzione] = useState(1);
  const s = SCONTRINI[scelto];
  const x = PORZIONI[porzione].x;
  const voci = s.voci.map((v) => ({ ...v, kcal: arrotonda(v.kcal * x) }));
  return (
    <div className="scelta">
      <div className="scelta-menu" role="radiogroup" aria-label="Piatto">
        {SCONTRINI.map((p, i) => (
          <button key={p.id} role="radio" aria-checked={i === scelto} className="voce-menu" onClick={() => setScelto(i)}>
            <span>{p.breve}</span>
            <b>{arrotonda(totale(p) * x).toLocaleString("it-IT")}</b>
          </button>
        ))}
      </div>
      <figure className="scelta-foto" key={`f-${s.id}`}>
        <Foto nome={s.foto} sizes="(max-width: 860px) 100vw, 34vw" />
        <figcaption>{s.nome}, {s.porzione}</figcaption>
      </figure>
      <div className="scelta-conto">
        <div className="porzioni-home" role="radiogroup" aria-label="Porzione">
          {PORZIONI.map((p, i) => (
            <button key={p.nome} role="radio" aria-checked={i === porzione} onClick={() => setPorzione(i)}>{p.nome}</button>
          ))}
        </div>
        <Scontrino
          key={`${s.id}-${porzione}`}
          nome={s.nome}
          porzione={porzione === 1 ? s.porzione : `${s.porzione}, porzione ${PORZIONI[porzione].nome.toLowerCase()}`}
          voci={voci}
          proteine={Math.round(s.proteine * x)}
          carboidrati={Math.round(s.carboidrati * x)}
          grassi={Math.round(s.grassi * x)}
        />
        <p className="scelta-nota">
          Valori della ricetta tradizionale. <a href={s.link}>Come è fatto il conto</a>
        </p>
      </div>
    </div>
  );
}
