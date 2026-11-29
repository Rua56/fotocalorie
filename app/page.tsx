import Pagina from "./componenti/Pagina";
import Foto from "./componenti/Foto";
import Scontrino from "./componenti/Scontrino";
import SceltaPiatto from "./componenti/SceltaPiatto";
import { CATEGORIE, PIATTI } from "../lib/piatti";
import { SCONTRINI } from "../lib/scontrini";
import type { NomeImmagine } from "../lib/immagini";

const FAQ = [
  ["Quanto è precisa la stima?", "Per un piatto ben inquadrato l'errore tipico è del 10-20%, come quando si pesa a occhio con esperienza. La parte più difficile sono i condimenti: per questo puoi correggere a parole (\"senza olio\", \"erano 2 fette\") e scegliere la porzione. Conta la tendenza della settimana, non la caloria esatta."],
  ["Le mie foto dove finiscono?", "Da nessuna parte. La foto viene ridotta sul telefono, inviata per l'analisi e cancellata subito dopo. Il diario resta salvato solo nel tuo telefono: non serve creare un account."],
  ["Devo scaricare un'app?", "No. FotoCalorie si apre dal browser e si aggiunge alla schermata Home come un'app: su iPhone tocca Condividi e poi \"Aggiungi alla schermata Home\", su Android il menu ⋮ e \"Installa app\"."],
  ["Riconosce i piatti fatti in casa?", "Sì: è pensato per la cucina italiana di tutti i giorni, dalla pasta della domenica alla pizza al taglio. Se un piatto è particolare, aggiungi due parole di descrizione e la stima migliora."],
  ["Come disdico?", "Dal profilo, \"Gestisci o disdici\": due clic, nessuna telefonata. L'abbonamento resta attivo fino alla fine del periodo pagato."],
  ["È adatto a tutti?", "No. Non è adatto a chi soffre o ha sofferto di disturbi alimentari, in gravidanza o sotto i 18 anni. Non è un dispositivo medico e non sostituisce un nutrizionista."],
];

const OLIO = [
  ["Un filo d'olio a crudo, 5 g", "45"],
  ["Un cucchiaio d'olio, 10 g", "90"],
  ["Una noce di burro, 10 g", "75"],
  ["Parmigiano grattugiato, 10 g", "39"],
  ["Olio che assorbono le melanzane fritte di una parmigiana", "180"],
];

const GIORNATA: { ora: string; dove: string; cosa: string; kcal: number; foto: NomeImmagine; forma: string }[] = [
  { ora: "8:10", dove: "al bar", cosa: "Cornetto e cappuccino", kcal: 330, foto: "cornetto", forma: "alta" },
  { ora: "13:15", dove: "in pausa pranzo", cosa: "Due tranci di pizza al taglio", kcal: 580, foto: "taglio", forma: "larga" },
  { ora: "19:00", dove: "all'aperitivo", cosa: "Spritz con patatine e olive", kcal: 320, foto: "spritz", forma: "larga" },
  { ora: "21:00", dove: "a cena", cosa: "Parmigiana e un tiramisù", kcal: 830, foto: "tiramisu", forma: "alta" },
];

const PREZZI = [
  { nome: "Per provare", dettaglio: "5 foto, senza carta e senza account", prezzo: "0 €", nota: "", azione: "Inizia gratis", primario: false },
  { nome: "Pro mensile", dettaglio: "Foto illimitate, diario, obiettivo e settimana", prezzo: "4,99 €", nota: "al mese", azione: "Inizia con 5 foto gratis", primario: false },
  { nome: "Pro annuale", dettaglio: "Tutto il mensile, al prezzo di 2,50 € al mese", prezzo: "29,99 €", nota: "all'anno", azione: "Inizia con 5 foto gratis", primario: true },
];

export default function Home() {
  const carbonara = SCONTRINI[0];
  const totaleGiorno = GIORNATA.reduce((a, g) => a + g.kcal, 0);
  return (
    <Pagina>
      <section className="eroe">
        <div className="eroe-testo">
          <h1>Fotografa. Leggi il&nbsp;conto.</h1>
          <p className="lead">
            Scatti il piatto e FotoCalorie ti stampa calorie, proteine, carboidrati e grassi di ogni ingrediente, olio compreso. Pensato per la cucina italiana.
          </p>
          <div className="azioni">
            <a className="bottone grande" href="/diario">Prova con 5 foto gratis</a>
            <p className="nota">Poi 4,99 € al mese o 29,99 € all&apos;anno. Niente account, niente app da scaricare.</p>
          </div>
        </div>
        <figure className="eroe-foto">
          <div className="cornice">
            <Foto nome="carbonara" sizes="(max-width: 860px) 100vw, 50vw" priorita className="lenta" />
          </div>
          <Scontrino className="eroe-scontrino" nome={carbonara.nome} porzione={carbonara.porzione} voci={carbonara.voci} proteine={carbonara.proteine} carboidrati={carbonara.carboidrati} grassi={carbonara.grassi} />
        </figure>
      </section>

      <section className="prova" aria-labelledby="t-prova">
        <div className="prova-testa">
          <h2 id="t-prova" className="entra">Scegli un piatto, guarda il conto</h2>
          <p className="entra" style={{ "--i": 1 } as React.CSSProperties}>
            Questo è lo scontrino che ricevi dopo la foto. Cambia piatto e porzione: la voce evidenziata è quella che a occhio si dimentica.
          </p>
        </div>
        <div className="entra" style={{ "--i": 2 } as React.CSSProperties}>
          <SceltaPiatto />
        </div>
      </section>

      <section className="olio" aria-labelledby="t-olio">
        <div className="olio-foto entra">
          <Foto nome="olio" sizes="(max-width: 860px) 100vw, 50vw" className="lenta" />
        </div>
        <div className="olio-testo">
          <h2 id="t-olio" className="entra">Un cucchiaio d&apos;olio fa 90&nbsp;kcal</h2>
          <p className="lead entra" style={{ "--i": 1 } as React.CSSProperties}>
            Soffritto, filo a crudo, frittura: sono le calorie che in foto non si vedono e che le app americane non contano. FotoCalorie le mette su una riga a parte.
          </p>
          <table className="olio-tabella entra" style={{ "--i": 2 } as React.CSSProperties}>
            <caption className="salta">Calorie dei condimenti</caption>
            <tbody>
              {OLIO.map(([voce, kcal]) => (
                <tr key={voce}>
                  <th scope="row">{voce}</th>
                  <td>{kcal}<small> kcal</small></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="giornata" aria-labelledby="t-giornata">
        <div className="giornata-testa">
          <h2 id="t-giornata" className="entra">Una giornata, quattro foto</h2>
          <p className="entra" style={{ "--i": 1 } as React.CSSProperties}>
            Il diario somma i pasti e li confronta con il tuo obiettivo, calcolato su età, peso e attività. Ecco un giovedì qualunque.
          </p>
        </div>
        <ol className="giornata-lista">
          {GIORNATA.map((g, i) => (
            <li key={g.ora} className={`momento ${g.forma} entra`} style={{ "--i": i } as React.CSSProperties}>
              <div className="cornice"><Foto nome={g.foto} sizes="(max-width: 860px) 100vw, 25vw" /></div>
              <p className="momento-ora">{g.ora}, {g.dove}</p>
              <p className="momento-cosa">{g.cosa}</p>
              <p className="momento-kcal">{g.kcal.toLocaleString("it-IT")} kcal</p>
            </li>
          ))}
        </ol>
        <p className="giornata-totale entra">
          <span>Totale del giovedì</span>
          <b>{totaleGiorno.toLocaleString("it-IT")} kcal</b>
        </p>
      </section>

      <section className="privacy" aria-labelledby="t-privacy">
        <h2 id="t-privacy" className="entra">Le tue foto non restano a noi</h2>
        <p className="privacy-frase entra" style={{ "--i": 1 } as React.CSSProperties}>
          La foto viene rimpicciolita sul telefono, analizzata e cancellata subito. Quello che mangi lo sai tu e lo sa il tuo telefono.
        </p>
        <ul className="privacy-lista entra" style={{ "--i": 2 } as React.CSSProperties}>
          <li><b>Niente account.</b> Apri il sito e fotografi.</li>
          <li><b>Il diario resta nel telefono.</b> Non lo salviamo sui nostri server.</li>
          <li><b>Si aggiunge alla Home.</b> Funziona come un&apos;app, senza scaricarla.</li>
          <li><b>Disdici in due clic.</b> Dal profilo, senza telefonate.</li>
        </ul>
      </section>

      <section className="prezzi" id="prezzi" aria-labelledby="t-prezzi">
        <h2 id="t-prezzi" className="entra">Cinque foto gratis, poi 4,99&nbsp;€</h2>
        <div className="listino entra" style={{ "--i": 1 } as React.CSSProperties} data-ui>
          {PREZZI.map((p) => (
            <div key={p.nome} className={p.primario ? "listino-riga primario" : "listino-riga"}>
              <div className="listino-voce">
                <h3>{p.nome}</h3>
                <p>{p.dettaglio}</p>
              </div>
              <p className="listino-prezzo">
                <b>{p.prezzo}</b>
                {p.nota ? <span>{p.nota}</span> : null}
              </p>
              <a className={p.primario ? "bottone grande" : "bottone secondario"} href="/diario">{p.azione}</a>
            </div>
          ))}
        </div>
        <p className="nota entra">Prezzi finali. Il pagamento passa da Stripe; l&apos;abbonamento si rinnova finché non lo disdici.</p>
      </section>

      <section className="indice" aria-labelledby="t-indice">
        <div className="indice-testa">
          <h2 id="t-indice" className="entra">Quante calorie ha…</h2>
          <p className="entra" style={{ "--i": 1 } as React.CSSProperties}>
            Trenta piatti italiani con la porzione tipica, la ricetta usata per il calcolo e dove si nascondono le calorie.
          </p>
        </div>
        <div className="indice-colonne">
          {CATEGORIE.map((c, i) => {
            const lista = PIATTI.filter((p) => p.categoria === c);
            if (!lista.length) return null;
            return (
              <div key={c} className="indice-gruppo entra" style={{ "--i": i % 4 } as React.CSSProperties}>
                <h3>{c}</h3>
                <ul>
                  {lista.map((p) => (
                    <li key={p.slug}>
                      <a href={`/calorie/${p.slug}`}><span>{p.nome}</span><b>{p.kcal}</b></a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="domande" aria-labelledby="t-domande">
        <h2 id="t-domande" className="entra">Domande che ci fanno</h2>
        <div className="domande-lista">
          {FAQ.map(([d, r], i) => (
            <details className="faq entra" key={d} style={{ "--i": i % 3 } as React.CSSProperties}>
              <summary>{d}</summary>
              <p>{r}</p>
            </details>
          ))}
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map(([d, r]) => ({ "@type": "Question", name: d, acceptedAnswer: { "@type": "Answer", text: r } })),
          }),
        }}
      />
    </Pagina>
  );
}
