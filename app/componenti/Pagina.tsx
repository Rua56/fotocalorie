import Logo from "./Logo";
import Entrata from "./Entrata";
import { EMAIL } from "../../lib/contatti";
import { IMMAGINI, pagina } from "../../lib/immagini";

export default function Pagina({ children, stretta }: { children: React.ReactNode; stretta?: boolean }) {
  return (
    <>
      <a href="#contenuto" className="salta">Vai al contenuto</a>
      <header className="barra">
        <a href="/" className="logo" translate="no">
          <Logo /> FotoCalorie
        </a>
        <nav className="menu" aria-label="Principale">
          <a href="/calorie">Calorie dei piatti</a>
          <a href="/#prezzi">Prezzi</a>
          <a href="/creator">Per creator</a>
          <a href="/diario" className="bottone piccolo">Apri l&apos;app</a>
        </nav>
      </header>
      <main id="contenuto" className={stretta ? "testo" : "home"}>{children}</main>
      <footer className="piede">
        <div className="piede-griglia">
          <div className="piede-testo">
            <h2>Il prossimo piatto, fotografalo.</h2>
            <p>
              FotoCalorie stima calorie e macronutrienti dalle foto dei pasti. Le stime sono indicative e non sostituiscono il parere di un medico o di un
              nutrizionista. Non è adatto a chi soffre o ha sofferto di disturbi alimentari, alle donne in gravidanza e ai minori di 18 anni.
            </p>
            <a href="/diario" className="bottone grande">Prova con 5 foto gratis</a>
          </div>
          <div>
            <h3>Calorie di</h3>
            <ul>
              <li><a href="/calorie/carbonara">Carbonara</a></li>
              <li><a href="/calorie/pizza-margherita">Pizza margherita</a></li>
              <li><a href="/calorie/piadina-crudo-squacquerone">Piadina</a></li>
              <li><a href="/calorie/tiramisu">Tiramisù</a></li>
              <li><a href="/calorie">Tutti i piatti</a></li>
            </ul>
          </div>
          <div>
            <h3>FotoCalorie</h3>
            <ul>
              <li><a href="/diario">Apri l&apos;app</a></li>
              <li><a href="/creator">Programma creator</a></li>
              <li><a href="/contatti">Contatti</a></li>
              <li><a href="/privacy">Privacy</a></li>
              <li><a href="/termini">Termini</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
          </div>
        </div>
        <p className="marchio" aria-hidden="true" translate="no">FotoCalorie</p>
        <p className="crediti">
          Foto da Wikimedia Commons:{" "}
          {Object.values(IMMAGINI).map((i, n, tutte) => (
            <span key={i.file}>
              <a href={pagina(i)}>{i.titolo}</a> di {i.autore}, {i.licenza}
              {n < tutte.length - 1 ? "; " : "."}
            </span>
          ))}
        </p>
      </footer>
      <Entrata />
    </>
  );
}
