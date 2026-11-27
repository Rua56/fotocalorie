import type { Metadata } from "next";
import Pagina from "../componenti/Pagina";
import { EMAIL } from "../../lib/contatti";

export const metadata: Metadata = {
  title: "Programma creator: il 50% di ogni abbonamento · FotoCalorie",
  description: "Sei un creator di fitness, cucina o nutrizione? Porta i tuoi follower su FotoCalorie con il tuo link e ricevi il 50% di ogni abbonamento per 12 mesi.",
  alternates: { canonical: "/creator" },
};

const OGGETTO = encodeURIComponent("Programma creator FotoCalorie");
const CORPO = encodeURIComponent("Ciao, vorrei il mio link creator.\n\nNome o nickname:\nProfilo Instagram/TikTok/YouTube:\nFollower circa:\nCodice che vorrei (es. il mio nome):\n");

export default function Creator() {
  return (
    <Pagina stretta>
      <span className="etichetta">Per creator di fitness, cucina e nutrizione</span>
      <h1>Il 50% di ogni abbonamento che porti. Per 12 mesi.</h1>
      <p className="sub">Nessun costo, nessun minimo di follower, nessun contenuto obbligatorio. Ti diamo un link personale e uno sconto per chi ti segue: ogni abbonamento che arriva da te ti fa guadagnare metà dell&apos;incasso.</p>
      <p><a className="bottone grande" href={`mailto:${EMAIL}?subject=${OGGETTO}&body=${CORPO}`}>Chiedi il tuo link</a></p>

      <h2>Quanto guadagni</h2>
      <table className="tabella">
        <tbody>
          <tr><th>Un abbonato annuale (29,99 €)</th><td>15,00 €</td></tr>
          <tr><th>Un abbonato mensile (4,99 €) per 12 mesi</th><td>fino a 29,94 €</td></tr>
          <tr><th>100 abbonati annuali</th><td>1.500 €</td></tr>
        </tbody>
      </table>
      <p className="hint">Il 50% è calcolato sull&apos;incasso netto delle commissioni di pagamento. Pagamento ogni mese, con un minimo di 20 €, tramite bonifico o PayPal.</p>

      <h2>Come funziona</h2>
      <ol>
        <li>Ci scrivi: ti mandiamo il link (es. <code>fotocalorie.vercel.app/?c=tuonome</code>) e un codice sconto per i tuoi follower.</li>
        <li>Fai un video come vuoi tu: fotografi il tuo pranzo, la pizza del sabato, la carbonara della nonna, e mostri quanto fa.</li>
        <li>Chi si abbona dal tuo link (o col tuo codice) entro 60 giorni viene attribuito a te. Ti mandiamo ogni mese il conteggio.</li>
      </ol>

      <h2>Idee per i contenuti che funzionano</h2>
      <ul>
        <li>&quot;Quante calorie ha davvero…&quot;: la pizza, l&apos;aperitivo, il pranzo dalla nonna, il pranzo al bar.</li>
        <li>&quot;Indovina le calorie&quot;: chiedi ai follower, poi mostri il risultato.</li>
        <li>&quot;Cosa mangio in un giorno&quot; con il conto finale del diario.</li>
        <li>Confronto: piatto fatto in casa contro quello del ristorante.</li>
      </ul>

      <h2>Regole semplici</h2>
      <ul>
        <li>Indica che il contenuto è in collaborazione (#adv o &quot;link affiliato&quot;), come prevede la normativa AGCOM.</li>
        <li>Niente promesse di dimagrimento, niente &quot;prima e dopo&quot;, niente diete estreme. FotoCalorie serve a sapere cosa si mangia, non a punirsi.</li>
        <li>Non usare pubblicità a pagamento sul nostro nome senza chiedercelo.</li>
      </ul>
    </Pagina>
  );
}
