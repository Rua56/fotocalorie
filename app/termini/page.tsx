import type { Metadata } from "next";
import Pagina from "../componenti/Pagina";
import { EMAIL } from "../../lib/contatti";

export const metadata: Metadata = {
  title: "Termini di servizio · FotoCalorie",
  description: "Condizioni d'uso e di abbonamento di FotoCalorie.",
  alternates: { canonical: "/termini" },
};

export default function Termini() {
  return (
    <Pagina stretta>
      <h1>Termini di servizio</h1>
      <h2>Cos&apos;è FotoCalorie</h2>
      <p>FotoCalorie stima calorie e macronutrienti di un pasto a partire da una foto o da una descrizione, con l&apos;intelligenza artificiale. Le stime sono indicative: possono sbagliare, soprattutto su condimenti e porzioni.</p>
      <h2>Non è un servizio medico</h2>
      <p>FotoCalorie non è un dispositivo medico, non fa diagnosi e non sostituisce il parere di un medico, di un dietista o di un nutrizionista. Non è adatto a chi soffre o ha sofferto di disturbi del comportamento alimentare, alle donne in gravidanza o in allattamento, a chi ha patologie che richiedono una dieta controllata (per esempio diabete o malattie renali) e ai minori di 18 anni. Usandolo dichiari di avere almeno 18 anni.</p>
      <h2>Prova gratuita e abbonamento</h2>
      <ul>
        <li>Le prime 5 analisi sono gratuite, senza carta.</li>
        <li>Pro costa 4,99 € al mese o 29,99 € all&apos;anno e si rinnova automaticamente finché non lo disdici. Il prezzo è comprensivo di eventuali imposte.</li>
        <li>Puoi disdire in qualsiasi momento dalla scheda Obiettivo (&quot;Gestisci o disdici&quot;) o scrivendoci: l&apos;abbonamento resta attivo fino alla fine del periodo pagato.</li>
        <li>Diritto di recesso: hai 14 giorni dal primo pagamento per chiedere il rimborso completo scrivendo a {EMAIL}.</li>
        <li>Pro include un uso normale fino a 40 analisi al giorno; in caso di uso automatizzato o abusivo possiamo sospendere l&apos;accesso.</li>
      </ul>
      <h2>I tuoi dati</h2>
      <p>Il diario è salvato solo sul tuo dispositivo: sei tu a doverlo conservare (puoi esportarlo). Dettagli nella <a href="/privacy">privacy</a>.</p>
      <h2>Responsabilità</h2>
      <p>Il servizio è fornito così com&apos;è. Nei limiti consentiti dalla legge non rispondiamo di decisioni alimentari o di salute prese sulla base delle stime.</p>
      <h2>Contatti</h2>
      <p>Riccardo Iuran, Gorizia (GO) · <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      <p className="hint">Ultimo aggiornamento: 27 novembre 2026.</p>
    </Pagina>
  );
}
