import type { Voce } from "../../lib/scontrini";

const kcal = (n: number) => n.toLocaleString("it-IT");

// Lo scontrino del piatto: ogni ingrediente è una riga, la voce che nella foto non si vede è evidenziata.
export default function Scontrino({ nome, porzione, voci, proteine, carboidrati, grassi, className }: { nome: string; porzione: string; voci: Voce[]; proteine: number; carboidrati: number; grassi: number; className?: string }) {
  const tot = voci.reduce((a, v) => a + v.kcal, 0);
  return (
    <div className={className ? `scontrino ${className}` : "scontrino"} data-ui>
      <p className="sc-testa" translate="no">FotoCalorie</p>
      <p className="sc-piatto">
        <b>{nome}</b>
        <span>{porzione}</span>
      </p>
      <ul className="sc-voci">
        {voci.map((v, i) => (
          <li key={v.voce} className={v.nascosta ? "riga nascosta" : "riga"} style={{ "--i": i } as React.CSSProperties}>
            <span>{v.voce}{v.nascosta ? <small>non si vede nella foto</small> : null}</span>
            <b>{kcal(v.kcal)}</b>
          </li>
        ))}
      </ul>
      <p className="sc-totale riga" style={{ "--i": voci.length } as React.CSSProperties}>
        <span>Totale</span>
        <b>{kcal(tot)} kcal</b>
      </p>
      <p className="sc-macro riga" style={{ "--i": voci.length + 1 } as React.CSSProperties}>
        Proteine {proteine} g · Carboidrati {carboidrati} g · Grassi {grassi} g
      </p>
    </div>
  );
}
