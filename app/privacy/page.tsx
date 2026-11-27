import type { Metadata } from "next";
import Pagina from "../componenti/Pagina";
import { EMAIL } from "../../lib/contatti";

export const metadata: Metadata = {
  title: "Privacy e cookie · FotoCalorie",
  description: "Come vengono trattate le foto dei pasti e i dati del diario in FotoCalorie.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <Pagina stretta>
      <h1>Privacy e cookie</h1>
      <p className="sub">In breve: le foto non vengono salvate e il diario resta sul tuo telefono. Niente account, niente pubblicità, niente profilazione.</p>

      <h2>Quali dati trattiamo</h2>
      <ul>
        <li>La foto del pasto e l&apos;eventuale descrizione che scrivi, solo per il tempo dell&apos;analisi.</li>
        <li>L&apos;indirizzo IP della richiesta, tenuto in memoria al massimo per 24 ore per limitare gli abusi.</li>
        <li>Se ti abboni: l&apos;email e il nome che inserisci su Stripe, l&apos;importo, lo stato dell&apos;abbonamento e, se sei arrivato dal link di un creator, il suo codice.</li>
      </ul>

      <h2>Il diario resta sul tuo telefono</h2>
      <p>
        Pasti, miniature delle foto, peso, altezza, età e obiettivo vengono salvati nella memoria locale del tuo browser e non arrivano ai nostri server.
        Non possiamo vederli né recuperarli: se cancelli i dati del sito o cambi telefono, il diario si perde, a meno che tu non l&apos;abbia esportato.
      </p>

      <h2>Come trattiamo le foto</h2>
      <ul>
        <li>La foto viene ridotta sul tuo telefono e inviata ai server di Vercel a Francoforte, che la elaborano in memoria e la cancellano al termine della risposta. Non la salviamo in archivi o database.</li>
        <li>Per riconoscere il piatto la foto viene inviata ad Anthropic (Claude) tramite API. Secondo i termini commerciali di Anthropic, i dati inviati tramite API non vengono usati per addestrare i modelli. Anthropic ha sede negli Stati Uniti: il trasferimento avviene con le garanzie previste dal GDPR.</li>
        <li>Fotografa solo il cibo: se nella foto compaiono persone, l&apos;analisi le ignora, ma è meglio evitarlo.</li>
        <li>I pagamenti avvengono su Stripe: i dati della carta li tratta solo Stripe e noi non li vediamo.</li>
      </ul>

      <h2>Cookie e memoria del browser</h2>
      <ul>
        <li>Un cookie tecnico conta le foto gratuite usate.</li>
        <li>Un cookie tecnico ricorda l&apos;abbonamento Pro attivo in questo browser.</li>
        <li>Un cookie tecnico ricorda per 60 giorni il codice del creator che ti ha consigliato FotoCalorie, per riconoscergli la commissione.</li>
        <li>La memoria locale del browser contiene il tuo diario.</li>
        <li>Non usiamo cookie di profilazione, pixel pubblicitari o strumenti di analisi di terze parti.</li>
      </ul>

      <h2>I tuoi diritti</h2>
      <p>Puoi chiedere accesso, rettifica, cancellazione o limitazione dei dati, opporti al trattamento e proporre reclamo al Garante per la protezione dei dati personali. Foto e diario non sono sui nostri server; per i dati dell&apos;abbonamento scrivici e li gestiamo con Stripe.</p>

      <h2>Titolare del trattamento</h2>
      <p>Riccardo Iuran, Gorizia (GO). Per qualsiasi richiesta sulla privacy scrivi a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      <p className="hint">Ultimo aggiornamento: 27 novembre 2026.</p>
    </Pagina>
  );
}
