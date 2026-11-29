// Foto da Wikimedia Commons con licenza libera. Il credito è nel piede di ogni pagina.
export type Immagine = { titolo: string; file: string; percorso: string; larghezze: number[]; alt: string; autore: string; licenza: string; w: number; h: number };

const BASE = "https://upload.wikimedia.org/wikipedia/commons/thumb/";

export const IMMAGINI = {
  carbonara: { titolo: "Spaghetti alla carbonara", file: "Espaguetis carbonara.jpg", percorso: "3/33/Espaguetis_carbonara.jpg", larghezze: [500, 960, 1280, 1920], alt: "Un piatto di spaghetti alla carbonara visto dall'alto", autore: "Javier Somoza", licenza: "CC BY-SA 4.0", w: 4, h: 3 },
  pizza: { titolo: "Pizza napoletana", file: "Pizza-napoletana.jpg", percorso: "4/46/Pizza-napoletana.jpg", larghezze: [500, 960, 1280], alt: "Una pizza margherita napoletana appena sfornata", autore: "Fabryx98", licenza: "CC BY-SA 4.0", w: 1838, h: 2046 },
  lasagne: { titolo: "Lasagne", file: "Lasagna (1).jpg", percorso: "6/6b/Lasagna_%281%29.jpg", larghezze: [500, 960, 1280], alt: "Una porzione di lasagne alla bolognese nel piatto", autore: "jeffreyw", licenza: "CC BY 2.0", w: 4, h: 3 },
  parmigiana: { titolo: "Parmigiana di melanzane", file: "Parmigiana de melanzale - Italiamos (41854).jpg", percorso: "b/b6/Parmigiana_de_melanzale_-_Italiamos_%2841854%29.jpg", larghezze: [500, 960, 1280], alt: "Una porzione di parmigiana di melanzane", autore: "Francesc Fort", licenza: "CC BY-SA 4.0", w: 3, h: 4 },
  arancini: { titolo: "Arancini", file: "Arancini 002.jpg", percorso: "e/ee/Arancini_002.jpg", larghezze: [500, 960, 1280], alt: "Arancini fritti appena fatti", autore: "Gmelfi", licenza: "pubblico dominio", w: 4, h: 3 },
  cornetto: { titolo: "Cornetto e cappuccino", file: "Cornetto e cappuccino.jpg", percorso: "0/0c/Cornetto_e_cappuccino.jpg", larghezze: [500, 960, 1280], alt: "Cornetto e cappuccino sul bancone del bar", autore: "Ensahequ", licenza: "CC BY-SA 4.0", w: 4, h: 3 },
  taglio: { titolo: "Pizza al taglio", file: "Taglio alla diavola.jpg", percorso: "a/a8/Taglio_alla_diavola.jpg", larghezze: [500, 960, 1280], alt: "Un trancio di pizza al taglio sulla carta del forno", autore: "JIP", licenza: "CC BY-SA 4.0", w: 4, h: 3 },
  spritz: { titolo: "Spritz a La Spezia", file: "Spritz in La Spezia.jpg", percorso: "9/9e/Spritz_in_La_Spezia.jpg", larghezze: [500, 960, 1280], alt: "Uno spritz all'aperitivo con patatine e olive", autore: "Tangopaso", licenza: "pubblico dominio", w: 4, h: 3 },
  tiramisu: { titolo: "Tiramisù", file: "Purezza's Legendary Tiramisu - Purezza 2024-12-17.jpg", percorso: "3/3d/Purezza%27s_Legendary_Tiramisu_-_Purezza_2024-12-17.jpg", larghezze: [500, 960, 1280], alt: "Una porzione di tiramisù spolverata di cacao", autore: "Andy Li", licenza: "CC0", w: 4, h: 3 },
  olio: { titolo: "Olio sulla pizza", file: "Olive oil poured over a pizza in Quebec City.jpg", percorso: "2/2c/Olive_oil_poured_over_a_pizza_in_Quebec_City.jpg", larghezze: [500, 960, 1280, 1920], alt: "Un filo d'olio versato sulla pizza", autore: "Wilfredor", licenza: "CC0", w: 4, h: 3 },
} satisfies Record<string, Immagine>;

export type NomeImmagine = keyof typeof IMMAGINI;

const nomeFile = (percorso: string) => percorso.split("/").pop()!;
export const url = (i: Immagine, w: number) => `${BASE}${i.percorso}/${w}px-${nomeFile(i.percorso)}`;
export const srcSet = (i: Immagine) => i.larghezze.map((w) => `${url(i, w)} ${w}w`).join(", ");
export const pagina = (i: Immagine) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(i.file.replace(/ /g, "_"))}`;
