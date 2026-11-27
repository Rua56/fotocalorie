import Pagina from "./componenti/Pagina";
import { PIATTI } from "../lib/piatti";

const FAQ = [
  ["Quanto è precisa la stima?", "Per un piatto ben inquadrato l'errore tipico è del 10-20%, come quando si pesa a occhio con esperienza. La parte più difficile sono i condimenti: per questo puoi correggere a parole (\"senza olio\", \"erano 2 fette\") e scegliere la porzione. Conta la tendenza della settimana, non la caloria esatta."],
  ["Le mie foto dove finiscono?", "Da nessuna parte. La foto viene ridotta sul telefono, inviata per l'analisi e cancellata subito dopo. Il diario resta salvato solo nel tuo telefono: non serve creare un account."],
  ["Devo scaricare un'app?", "No. FotoCalorie si apre dal browser e si aggiunge alla schermata Home come un'app: su iPhone tocca Condividi e poi \"Aggiungi alla schermata Home\", su Android il menu ⋮ e \"Installa app\"."],
  ["Riconosce i piatti fatti in casa?", "Sì: è pensato per la cucina italiana di tutti i giorni, dalla pasta della domenica alla pizza al taglio. Se un piatto è particolare, aggiungi due parole di descrizione e la stima migliora."],
  ["Come disdico?", "Dal profilo, \"Gestisci o disdici\": due clic, nessuna telefonata. L'abbonamento resta attivo fino alla fine del periodo pagato."],
  ["È adatto a tutti?", "No. Non è adatto a chi soffre o ha sofferto di disturbi alimentari, in gravidanza o sotto i 18 anni. Non è un dispositivo medico e non sostituisce un nutrizionista."],
];

export default function Home() {
  const esempi = ["carbonara", "pizza-margherita", "piadina-crudo-squacquerone", "arancino", "tiramisu", "cornetto"].map((s) => PIATTI.find((p) => p.slug === s)!);
  return (
    <Pagina>
      <section className="eroe">
        <div>
          <span className="etichetta">Pensato per la cucina italiana</span>
          <h1>Fotografa il piatto. Le calorie le contiamo noi.</h1>
          <p className="sub">
            Scatta una foto prima di mangiare: in 10 secondi sai calorie, proteine, carboidrati e grassi. Riconosce carbonara, parmigiana, piadina e pizza al taglio,
            e sa quanto olio c&apos;è davvero nel piatto.
          </p>
          <div className="azioni">
            <a className="bottone grande" href="/diario">Prova gratis: 5 foto</a>
            <a className="bottone secondario" href="#come">Come funziona</a>
          </div>
          <p className="hint">Niente account, niente app da scaricare. Le foto non vengono salvate.</p>
        </div>
        <div className="telefono" aria-hidden="true">
          <div className="schermo">
            <div className="foto-finta" />
            <div className="dentro">
              <b style={{ fontFamily: "var(--titoli)", fontSize: 20 }}>Spaghetti alla carbonara</b>
              <div className="numero" style={{ margin: "8px 0" }}>690 kcal</div>
              <div className="riga"><span>Spaghetti cotti · un piatto</span><b>360</b></div>
              <div className="riga"><span>Guanciale · 40 g</span><b>260</b></div>
              <div className="riga"><span>Pecorino e tuorlo</span><b>70</b></div>
              <div className="hint" style={{ marginTop: 8 }}>Carboidrati 75 g · Proteine 28 g · Grassi 30 g</div>
            </div>
          </div>
        </div>
      </section>

      <section className="sezione" id="come">
        <h2>Tre gesti, tutto qui</h2>
        <div className="griglia3">
          <div className="scheda"><div className="numero">1</div><h3>Scatti la foto</h3><p>Dall&apos;alto, col piatto intero. Va bene anche il menu del ristorante o due parole scritte.</p></div>
          <div className="scheda"><div className="numero">2</div><h3>L&apos;AI riconosce il piatto</h3><p>Separa pasta, condimento, formaggio e olio, stima le porzioni e calcola calorie e macronutrienti.</p></div>
          <div className="scheda"><div className="numero">3</div><h3>Vedi quanto ti resta</h3><p>Il diario somma la giornata rispetto al tuo obiettivo e ti mostra la settimana. Senza pesare niente.</p></div>
        </div>
      </section>

      <section className="sezione">
        <h2>Perché le altre app sbagliano con la nostra cucina</h2>
        <div className="griglia3">
          <div className="scheda"><h3>🍝 Porzioni vere</h3><p>Un piatto di pasta a casa non è una &quot;cup&quot; americana. Ragioniamo in piatti fondi, fette, tranci e tazzine.</p></div>
          <div className="scheda"><h3>🫒 L&apos;olio non sparisce</h3><p>Soffritto, filo a crudo, frittura: sono le calorie che si dimenticano. Le contiamo a parte, così le vedi.</p></div>
          <div className="scheda"><h3>🇮🇹 Nomi italiani</h3><p>Supplì, squacquerone, cassoeula, friarielli: li chiami come li chiami tu, senza cercare traduzioni in un database inglese.</p></div>
        </div>
      </section>

      <section className="sezione" id="prezzi">
        <h2>Prezzi</h2>
        <p className="sub">Le prime 5 foto sono gratis, senza carta. Poi scegli tu.</p>
        <div className="prezzi">
          <div className="scheda consigliato">
            <h3>Pro annuale</h3>
            <div className="prezzo">29,99 € <small>all&apos;anno</small></div>
            <p className="hint">2,50 € al mese, meno di un caffè a settimana</p>
            <ul className="elenco-spunte"><li>Foto illimitate</li><li>Diario, obiettivo e settimana</li><li>Disdici quando vuoi</li></ul>
            <a className="bottone grande largo" href="/diario">Inizia con 5 foto gratis</a>
          </div>
          <div className="scheda">
            <h3>Pro mensile</h3>
            <div className="prezzo">4,99 € <small>al mese</small></div>
            <p className="hint">Per provare un mese</p>
            <ul className="elenco-spunte"><li>Foto illimitate</li><li>Diario, obiettivo e settimana</li><li>Disdici quando vuoi</li></ul>
            <a className="bottone secondario largo" href="/diario">Inizia con 5 foto gratis</a>
          </div>
        </div>
      </section>

      <section className="sezione">
        <h2>Quante calorie ha…</h2>
        <ul className="piatti-lista">
          {esempi.map((p) => (
            <li key={p.slug}><a href={`/calorie/${p.slug}`}><span>{p.nome}</span><b>{p.kcal} kcal</b></a></li>
          ))}
        </ul>
        <p><a href="/calorie">Tutti i piatti italiani</a></p>
      </section>

      <section className="sezione">
        <h2>Domande frequenti</h2>
        {FAQ.map(([d, r]) => (
          <details className="faq" key={d}><summary>{d}</summary><p>{r}</p></details>
        ))}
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
