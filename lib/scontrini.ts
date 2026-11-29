// Scontrini di esempio per la home: le voci sommano esattamente ai valori delle schede in lib/piatti.ts.
import { piatto } from "./piatti";
import type { NomeImmagine } from "./immagini";

export type Voce = { voce: string; kcal: number; nascosta?: boolean };
export type Scontrino = { id: string; nome: string; breve: string; porzione: string; foto: NomeImmagine; voci: Voce[]; proteine: number; carboidrati: number; grassi: number; link: string };

const macro = (...slug: string[]) => {
  const p = slug.map((s) => piatto(s)!);
  return { proteine: p.reduce((a, x) => a + x.proteine, 0), carboidrati: p.reduce((a, x) => a + x.carboidrati, 0), grassi: p.reduce((a, x) => a + x.grassi, 0) };
};

export const SCONTRINI: Scontrino[] = [
  {
    id: "carbonara", nome: "Spaghetti alla carbonara", breve: "Carbonara", porzione: "un piatto", foto: "carbonara", link: "/calorie/carbonara",
    voci: [
      { voce: "Spaghetti, 100 g crudi", kcal: 350 },
      { voce: "Guanciale, 40 g", kcal: 185, nascosta: true },
      { voce: "Tuorlo e mezzo", kcal: 80 },
      { voce: "Pecorino romano, 20 g", kcal: 75 },
    ],
    ...macro("carbonara"),
  },
  {
    id: "pizza", nome: "Pizza margherita", breve: "Margherita", porzione: "una pizza tonda", foto: "pizza", link: "/calorie/pizza-margherita",
    voci: [
      { voce: "Impasto, 180 g di farina", kcal: 560 },
      { voce: "Fiordilatte, 80 g", kcal: 200 },
      { voce: "Pomodoro, 80 g", kcal: 25 },
      { voce: "Filo d'olio a crudo, 5 g", kcal: 45, nascosta: true },
    ],
    ...macro("pizza-margherita"),
  },
  {
    id: "lasagne", nome: "Lasagne alla bolognese", breve: "Lasagne", porzione: "un rettangolo da teglia", foto: "lasagne", link: "/calorie/lasagne",
    voci: [
      { voce: "Sfoglia all'uovo", kcal: 150 },
      { voce: "Ragù di manzo e maiale", kcal: 170 },
      { voce: "Besciamella tra gli strati", kcal: 140, nascosta: true },
      { voce: "Parmigiano, 15 g", kcal: 80 },
    ],
    ...macro("lasagne"),
  },
  {
    id: "parmigiana", nome: "Parmigiana di melanzane", breve: "Parmigiana", porzione: "una porzione", foto: "parmigiana", link: "/calorie/parmigiana-di-melanzane",
    voci: [
      { voce: "Melanzane, 200 g", kcal: 50 },
      { voce: "Olio assorbito in frittura, 20 g", kcal: 180, nascosta: true },
      { voce: "Mozzarella, 60 g", kcal: 150 },
      { voce: "Sugo e parmigiano", kcal: 90 },
    ],
    ...macro("parmigiana-di-melanzane"),
  },
  {
    id: "arancino", nome: "Arancino al ragù", breve: "Arancino", porzione: "uno grande da rosticceria", foto: "arancini", link: "/calorie/arancino",
    voci: [
      { voce: "Riso allo zafferano", kcal: 230 },
      { voce: "Ragù e piselli", kcal: 90 },
      { voce: "Caciocavallo", kcal: 60 },
      { voce: "Panatura e frittura", kcal: 160, nascosta: true },
    ],
    ...macro("arancino"),
  },
  {
    id: "colazione", nome: "Cornetto e cappuccino", breve: "Cornetto e cappuccino", porzione: "colazione al bar", foto: "cornetto", link: "/calorie/cornetto",
    voci: [
      { voce: "Cornetto vuoto, pasta lievitata", kcal: 140 },
      { voce: "Burro della sfoglia", kcal: 110, nascosta: true },
      { voce: "Cappuccino, latte intero", kcal: 80 },
    ],
    ...macro("cornetto", "cappuccino"),
  },
];

export const totale = (s: Scontrino) => s.voci.reduce((a, v) => a + v.kcal, 0);
