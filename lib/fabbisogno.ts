// Obiettivo calorico giornaliero: metabolismo basale con la formula di Mifflin-St Jeor × livello di attività,
// con un deficit o surplus moderato. Mai sotto una soglia minima prudente: l'app non propone diete drastiche.

export type Profilo = {
  sesso: "donna" | "uomo";
  eta: number;
  altezza: number; // cm
  peso: number; // kg
  attivita: "sedentaria" | "leggera" | "moderata" | "intensa";
  obiettivo: "perdere" | "mantenere" | "aumentare";
};

const MOLTIPLICATORI = { sedentaria: 1.2, leggera: 1.375, moderata: 1.55, intensa: 1.725 } as const;
export const MINIMO = { donna: 1400, uomo: 1700 } as const;

export function valido(p: Partial<Profilo>): p is Profilo {
  return (
    (p.sesso === "donna" || p.sesso === "uomo") &&
    Number(p.eta) >= 18 && Number(p.eta) <= 100 &&
    Number(p.altezza) >= 130 && Number(p.altezza) <= 230 &&
    Number(p.peso) >= 35 && Number(p.peso) <= 300 &&
    Boolean(p.attivita && p.attivita in MOLTIPLICATORI) &&
    (p.obiettivo === "perdere" || p.obiettivo === "mantenere" || p.obiettivo === "aumentare")
  );
}

export function basale(p: Profilo): number {
  return 10 * p.peso + 6.25 * p.altezza - 5 * p.eta + (p.sesso === "uomo" ? 5 : -161);
}

export function obiettivoKcal(p: Profilo): { kcal: number; mantenimento: number; limitato: boolean } {
  const mantenimento = Math.round(basale(p) * MOLTIPLICATORI[p.attivita]);
  let kcal = mantenimento;
  if (p.obiettivo === "perdere") kcal = mantenimento - Math.min(500, Math.round(mantenimento * 0.2));
  if (p.obiettivo === "aumentare") kcal = mantenimento + 300;
  const minimo = MINIMO[p.sesso];
  const limitato = kcal < minimo;
  kcal = Math.max(kcal, minimo);
  return { kcal: Math.round(kcal / 10) * 10, mantenimento, limitato };
}

/** Ripartizione indicativa stile mediterraneo: 50% carboidrati, 20% proteine, 30% grassi. */
export function macroObiettivo(kcal: number) {
  return { carboidrati: Math.round((kcal * 0.5) / 4), proteine: Math.round((kcal * 0.2) / 4), grassi: Math.round((kcal * 0.3) / 9) };
}
