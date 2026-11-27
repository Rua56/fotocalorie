import type { Metadata } from "next";
import Pagina from "../componenti/Pagina";
import { EMAIL } from "../../lib/contatti";

export const metadata: Metadata = {
  title: "Contatti e assistenza · FotoCalorie",
  description: "Scrivici per assistenza, abbonamenti, rimborsi o per il programma creator.",
  alternates: { canonical: "/contatti" },
};

export default function Contatti() {
  return (
    <Pagina stretta>
      <h1>Contatti e assistenza</h1>
      <p className="sub">Rispondiamo entro un giorno lavorativo, in italiano.</p>
      <p><a className="bottone" href={`mailto:${EMAIL}?subject=FotoCalorie`}>Scrivi a {EMAIL}</a></p>
      <p className="hint">Se scrivi per un pagamento, indica l&apos;email usata su Stripe e la data dell&apos;acquisto.</p>
      <h2>Domande frequenti</h2>
      <p><b>Ho pagato ma Pro non risulta attivo.</b> Succede se hai cambiato telefono o browser, o cancellato i dati del sito. Apri il link che ti abbiamo mostrato dopo il pagamento, oppure scrivici con l&apos;email della ricevuta e te lo inviamo.</p>
      <p><b>Ho cambiato telefono e il diario non c&apos;è.</b> Il diario è salvato solo sul telefono. Se l&apos;avevi esportato, usa &quot;Importa&quot; nella scheda Obiettivo.</p>
      <p><b>Voglio disdire.</b> Nella scheda Obiettivo tocca &quot;Gestisci o disdici&quot;, oppure scrivici: disdiciamo noi.</p>
      <p><b>Sono un creator.</b> Guarda il <a href="/creator">programma creator</a>: il 50% di ogni abbonamento che porti.</p>
    </Pagina>
  );
}
