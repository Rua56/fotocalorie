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
