// Controlli veloci senza AI: npm test
import assert from "node:assert/strict";
import { obiettivoKcal, valido, MINIMO } from "../lib/fabbisogno.ts";
import { PIATTI, CATEGORIE } from "../lib/piatti.ts";
import { somma } from "../lib/tipi.ts";

const p = { sesso: "donna", eta: 35, altezza: 165, peso: 65, attivita: "leggera", obiettivo: "perdere" } as const;
assert.ok(valido(p));
const o = obiettivoKcal(p);
assert.ok(o.kcal < o.mantenimento && o.kcal >= MINIMO.donna, "deficit moderato sopra il minimo");
assert.ok(obiettivoKcal({ ...p, peso: 40, altezza: 150, attivita: "sedentaria" }).kcal >= MINIMO.donna);
assert.equal(valido({ ...p, eta: 15 }), false);

const slug = new Set<string>();
for (const x of PIATTI) {
  assert.ok(!slug.has(x.slug), `slug doppio ${x.slug}`); slug.add(x.slug);
  assert.ok((CATEGORIE as readonly string[]).includes(x.categoria), `categoria ${x.slug}`);
  if (x.slug === "spritz") continue; // l'alcol (7 kcal/g) non è nei macro
  const stima = x.proteine * 4 + x.carboidrati * 4 + x.grassi * 9;
  assert.ok(Math.abs(stima - x.kcal) / x.kcal < 0.2, `macro incoerenti ${x.slug}: ${stima} vs ${x.kcal}`);
}
assert.equal(somma([{ kcal: 100, proteine: 5, carboidrati: 10, grassi: 3 }], 1.5).kcal, 150);
console.log(`OK: ${PIATTI.length} piatti, obiettivo esempio ${o.kcal} kcal`);

// Gli scontrini della home devono sommare ai valori delle schede.
{
  const { SCONTRINI, totale } = await import("../lib/scontrini.ts");
  const { piatto } = await import("../lib/piatti.ts");
  const attesi: Record<string, number> = { carbonara: piatto("carbonara")!.kcal, pizza: piatto("pizza-margherita")!.kcal, lasagne: piatto("lasagne")!.kcal, parmigiana: piatto("parmigiana-di-melanzane")!.kcal, arancino: piatto("arancino")!.kcal, colazione: piatto("cornetto")!.kcal + piatto("cappuccino")!.kcal };
  for (const s of SCONTRINI) {
    if (totale(s) !== attesi[s.id]) throw new Error(`Scontrino ${s.id}: ${totale(s)} invece di ${attesi[s.id]}`);
  }
  console.log("ok scontrini della home");
}
