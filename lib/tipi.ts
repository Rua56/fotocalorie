export type Alimento = {
  nome: string;
  porzione: string;
  grammi: number;
  kcal: number;
  proteine: number;
  carboidrati: number;
  grassi: number;
};

export type Analisi = {
  piatto: string;
  alimenti: Alimento[];
  affidabilita: "alta" | "media" | "bassa";
  nota: string;
  domanda: string;
  cibo: boolean;
};

export const LIMITI = {
  fotoByte: 1_500_000, // la foto arriva già ridotta dal browser (~1024 px)
  caratteriTesto: 600,
  richiesteOra: 30,
};

export type Totali = { kcal: number; proteine: number; carboidrati: number; grassi: number };

export function somma(alimenti: Pick<Alimento, "kcal" | "proteine" | "carboidrati" | "grassi">[], fattore = 1): Totali {
  const t = alimenti.reduce(
    (a, x) => ({ kcal: a.kcal + x.kcal, proteine: a.proteine + x.proteine, carboidrati: a.carboidrati + x.carboidrati, grassi: a.grassi + x.grassi }),
    { kcal: 0, proteine: 0, carboidrati: 0, grassi: 0 },
  );
  return {
    kcal: Math.round(t.kcal * fattore),
    proteine: Math.round(t.proteine * fattore),
    carboidrati: Math.round(t.carboidrati * fattore),
    grassi: Math.round(t.grassi * fattore),
  };
}
