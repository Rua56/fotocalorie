// Prova reale dell'analisi AI: npm run prova -- foto1.jpg foto2.jpg  (serve ANTHROPIC_API_KEY)
// Senza argomenti prova una descrizione a parole.
import { readFileSync } from "node:fs";
import { analizzaPasto } from "../lib/ai";
import { somma } from "../lib/tipi";

const file = process.argv.slice(2);
const casi = file.length ? file.map((f) => ({ nome: f, fotoBase64: readFileSync(f).toString("base64") })) : [{ nome: "testo", testo: "un piatto di carbonara al ristorante e un tiramisù" }];
for (const c of casi) {
  const t0 = Date.now();
  const a = await analizzaPasto(c);
  console.log(`\n${c.nome} → ${a.piatto} (${a.affidabilita}) in ${((Date.now() - t0) / 1000).toFixed(1)} s, ${somma(a.alimenti).kcal} kcal`);
  for (const x of a.alimenti) console.log(`  - ${x.nome}: ${x.porzione}, ${x.grammi} g, ${x.kcal} kcal`);
  if (a.nota) console.log(`  nota: ${a.nota}`);
  if (a.domanda) console.log(`  domanda: ${a.domanda}`);
}
