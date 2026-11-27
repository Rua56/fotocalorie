import Logo from "./Logo";
import { EMAIL } from "../../lib/contatti";

export default function Pagina({ children, stretta }: { children: React.ReactNode; stretta?: boolean }) {
  return (
    <>
      <a href="#contenuto" className="salta">Vai al contenuto</a>
      <header className="barra">
        <div className="contenuto">
          <a href="/" className="logo" translate="no">
            <Logo /> FotoCalorie
          </a>
          <nav className="menu" aria-label="Principale">
            <a href="/calorie">Calorie dei piatti</a>
            <a href="/#prezzi">Prezzi</a>
            <a href="/creator">Per creator</a>
            <a href="/diario" className="bottone piccolo">Apri l&apos;app</a>
          </nav>
        </div>
      </header>
      <main id="contenuto" className={stretta ? "testo" : undefined}>{children}</main>
      <footer className="piede">
        <div className="contenuto colonna">
          <div className="piede-griglia">
            <div>
              <p>
                FotoCalorie stima calorie e macronutrienti dalle foto dei pasti. Le stime sono indicative e non sostituiscono il parere di un medico o di un
                nutrizionista. Non adatto a chi soffre o ha sofferto di disturbi alimentari, alle donne in gravidanza e ai minori di 18 anni.
              </p>
              <p className="hint" style={{ color: "#c9b9a3" }}>Le foto non vengono salvate: il diario resta sul tuo telefono.</p>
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
                <li><a href="/creator">Programma creator (50%)</a></li>
                <li><a href="/contatti">Contatti</a></li>
                <li><a href="/privacy">Privacy</a></li>
                <li><a href="/termini">Termini</a></li>
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
