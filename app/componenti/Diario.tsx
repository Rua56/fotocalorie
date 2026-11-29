"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { macroObiettivo, obiettivoKcal, valido, type Profilo } from "../../lib/fabbisogno";
import { somma, type Alimento, type Analisi } from "../../lib/tipi";

// Tutto il diario resta nel telefono (localStorage). Al server arriva solo la foto da analizzare, che non viene salvata.

type Voce = {
  id: string;
  data: string; // AAAA-MM-GG
  ora: string; // HH:MM
  pasto: Pasto;
  piatto: string;
  alimenti: Alimento[];
  fattore: number;
  miniatura?: string;
};
type Pasto = "colazione" | "pranzo" | "cena" | "spuntino";
type Archivio = { versione: 1; profilo?: Profilo; voci: Voce[] };
type Stato = { pagamenti: boolean; pro: boolean; gratisRimaste: number | null };

const CHIAVE = "fc_diario_v1";
const PASTI: { id: Pasto; nome: string; icona: string }[] = [
  { id: "colazione", nome: "Colazione", icona: "☕" },
  { id: "pranzo", nome: "Pranzo", icona: "🍝" },
  { id: "spuntino", nome: "Spuntino", icona: "🍎" },
  { id: "cena", nome: "Cena", icona: "🍽️" },
];
const PORZIONI = [0.5, 0.75, 1, 1.25, 1.5, 2];
const nomePorzione = (f: number) => ({ 0.5: "½", 0.75: "¾", 1: "Come in foto", 1.25: "+¼", 1.5: "1 e ½", 2: "Doppia" })[f] ?? `×${f}`;

const oggi = () => dataLocale(new Date());
function dataLocale(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function spostaGiorno(data: string, giorni: number) {
  const [a, m, g] = data.split("-").map(Number);
  return dataLocale(new Date(a, m - 1, g + giorni));
}
function etichettaGiorno(data: string) {
  if (data === oggi()) return "Oggi";
  if (data === spostaGiorno(oggi(), -1)) return "Ieri";
  const [a, m, g] = data.split("-").map(Number);
  return new Date(a, m - 1, g).toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" });
}
function pastoDaOra(): Pasto {
  const h = new Date().getHours();
  if (h < 11) return "colazione";
  if (h < 15) return "pranzo";
  if (h < 18) return "spuntino";
  return "cena";
}

function leggi(): Archivio {
  try {
    const a = JSON.parse(localStorage.getItem(CHIAVE) ?? "null");
    if (a && Array.isArray(a.voci)) return a;
  } catch {}
  return { versione: 1, voci: [] };
}
function scrivi(a: Archivio): boolean {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(a));
    return true;
  } catch {
    // Memoria piena: tolgo le miniature più vecchie e riprovo.
    try {
      const ridotto = { ...a, voci: a.voci.map((v, i) => (i < a.voci.length - 30 ? { ...v, miniatura: undefined } : v)) };
      localStorage.setItem(CHIAVE, JSON.stringify(ridotto));
      return true;
    } catch {
      return false;
    }
  }
}

/** Riduce la foto nel browser: ~1024 px per l'AI e una miniatura piccola per il diario. */
async function preparaFoto(file: File): Promise<{ grande: string; mini: string }> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, ko) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => ko(new Error("Foto non leggibile"));
      i.src = url;
    });
    const disegna = (lato: number, qualita: number, quadrata = false) => {
      const c = document.createElement("canvas");
      const s = Math.min(1, lato / Math.max(img.naturalWidth, img.naturalHeight));
      if (quadrata) {
        const m = Math.min(img.naturalWidth, img.naturalHeight);
        c.width = c.height = lato;
        c.getContext("2d")!.drawImage(img, (img.naturalWidth - m) / 2, (img.naturalHeight - m) / 2, m, m, 0, 0, lato, lato);
      } else {
        c.width = Math.round(img.naturalWidth * s);
        c.height = Math.round(img.naturalHeight * s);
        c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      }
      return c.toDataURL("image/jpeg", qualita);
    };
    return { grande: disegna(1024, 0.82), mini: disegna(120, 0.6, true) };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Cerchio({ consumate, obiettivo }: { consumate: number; obiettivo: number }) {
  const r = 56;
  const circ = 2 * Math.PI * r;
  const quota = Math.min(1, obiettivo ? consumate / obiettivo : 0);
  const oltre = obiettivo > 0 && consumate > obiettivo;
  const restano = Math.max(0, obiettivo - consumate);
  return (
    <div className="cerchio">
      <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
        <circle cx="66" cy="66" r={r} stroke="#f2e7d0" strokeWidth="12" fill="none" />
        {quota > 0 && <circle cx="66" cy="66" r={r} stroke={oltre ? "#c8412a" : "#173a2c"} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={`${circ * quota} ${circ}`} />}
      </svg>
      <div className="dentro">
        {obiettivo ? (
          <>
            <span className="numero-grande">{oltre ? consumate - obiettivo : restano}</span>
            <span className="hint">{oltre ? "kcal oltre" : "kcal restano"}</span>
          </>
        ) : (
          <>
            <span className="numero-grande">{consumate}</span>
            <span className="hint">kcal oggi</span>
          </>
        )}
      </div>
    </div>
  );
}

function BarraMacro({ nome, valore, obiettivo, colore }: { nome: string; valore: number; obiettivo?: number; colore: string }) {
  return (
    <div className="macro-riga">
      <b>{nome}</b> {valore} g{obiettivo ? <span className="hint"> / {obiettivo} g</span> : null}
      <div className="barra-m">
        <i style={{ width: `${Math.min(100, obiettivo ? (valore / obiettivo) * 100 : 0)}%`, background: colore }} />
      </div>
    </div>
  );
}

export default function Diario() {
  const [archivio, setArchivio] = useState<Archivio>({ versione: 1, voci: [] });
  const [pronto, setPronto] = useState(false);
  const [giorno, setGiorno] = useState(oggi());
  const [scheda, setScheda] = useState<"giorno" | "settimana" | "profilo">("giorno");
  const [stato, setStato] = useState<Stato | null>(null);
  const [aperto, setAperto] = useState<null | "aggiungi" | "pro" | "voce">(null);
  const [voceAperta, setVoceAperta] = useState<Voce | null>(null);
  const [messaggio, setMessaggio] = useState<string | null>(null);
  const [linkPro, setLinkPro] = useState<string | null>(null);

  useEffect(() => {
    setArchivio(leggi());
    setPronto(true);
    const q = new URLSearchParams(location.search);
    const p = q.get("pagamento");
    if (p === "ok") {
      setMessaggio("Benvenuto in Pro! Puoi fotografare tutti i pasti che vuoi.");
      const sid = q.get("sid");
      if (sid) setLinkPro(`${location.origin}/api/pro?sid=${sid}`);
    } else if (p === "annullato") setMessaggio("Pagamento annullato: non ti è stato addebitato nulla.");
    else if (p) setMessaggio("Non sono riuscito a verificare il pagamento. Scrivici e lo sistemiamo.");
    if (p) history.replaceState(null, "", "/diario");
    fetch("/api/pro").then((r) => r.json()).then(setStato).catch(() => {});
  }, []);

  function salva(a: Archivio) {
    setArchivio(a);
    if (!scrivi(a)) setMessaggio("La memoria del browser è piena: esporta il diario dal profilo e cancella i giorni vecchi.");
  }

  const profilo = archivio.profilo;
  const obiettivo = profilo && valido(profilo) ? obiettivoKcal(profilo).kcal : 0;
  const macroOb = obiettivo ? macroObiettivo(obiettivo) : undefined;
  const vociGiorno = useMemo(() => archivio.voci.filter((v) => v.data === giorno), [archivio, giorno]);
  const totGiorno = useMemo(() => {
    const t = vociGiorno.map((v) => somma(v.alimenti, v.fattore));
    return t.reduce((a, x) => ({ kcal: a.kcal + x.kcal, proteine: a.proteine + x.proteine, carboidrati: a.carboidrati + x.carboidrati, grassi: a.grassi + x.grassi }), { kcal: 0, proteine: 0, carboidrati: 0, grassi: 0 });
  }, [vociGiorno]);

  async function apriPagamento(piano: "mese" | "anno") {
    const r = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ piano }) });
    const d = await r.json().catch(() => ({}));
    if (d.url) location.href = d.url;
    else setMessaggio(d.errore ?? "Non riesco ad aprire il pagamento.");
  }
  async function gestisci() {
    const r = await fetch("/api/portale", { method: "POST" });
    const d = await r.json().catch(() => ({}));
    if (d.url) location.href = d.url;
    else setMessaggio(d.errore ?? "Non riesco ad aprire la gestione dell'abbonamento.");
  }

  if (!pronto) return <div className="attesa"><div className="rotella" /></div>;

  const senzaProfilo = !profilo;

  return (
    <>
      {messaggio && (
        <div className="avviso" role="status">
          {messaggio}{" "}
          <button className="link" onClick={() => setMessaggio(null)}>Ok</button>
          {linkPro && (
            <p className="hint" style={{ marginBottom: 0 }}>
              Per attivare Pro anche su un altro telefono o browser apri questo link lì (tienilo per te): <br />
              <input readOnly value={linkPro} onFocus={(e) => e.currentTarget.select()} />
            </p>
          )}
        </div>
      )}

      <div className="schede-tab" role="tablist">
        {(["giorno", "settimana", "profilo"] as const).map((s) => (
          <button key={s} role="tab" aria-selected={scheda === s} onClick={() => setScheda(s)}>
            {s === "giorno" ? "Diario" : s === "settimana" ? "Settimana" : "Obiettivo"}
          </button>
        ))}
      </div>

      {scheda === "giorno" && (
        <>
          <div className="app-testa">
            <div className="giorno-nav">
              <button className="secondario" aria-label="Giorno prima" onClick={() => setGiorno(spostaGiorno(giorno, -1))}>‹</button>
              <span>{etichettaGiorno(giorno)}</span>
              <button className="secondario" aria-label="Giorno dopo" disabled={giorno >= oggi()} onClick={() => setGiorno(spostaGiorno(giorno, 1))}>›</button>
            </div>
            {stato?.pagamenti && !stato.pro && stato.gratisRimaste !== null && (
              <button className="link" onClick={() => setAperto("pro")}>{stato.gratisRimaste} foto gratis</button>
            )}
            {stato?.pro && <span className="etichetta" style={{ margin: 0 }}>Pro</span>}
          </div>

          <div className="cerchio-box">
            <Cerchio consumate={totGiorno.kcal} obiettivo={obiettivo} />
            <div className="macro">
              <div className="hint">{totGiorno.kcal} kcal mangiate{obiettivo ? ` su ${obiettivo}` : ""}</div>
              <BarraMacro nome="Carboidrati" valore={totGiorno.carboidrati} obiettivo={macroOb?.carboidrati} colore="var(--carbo)" />
              <BarraMacro nome="Proteine" valore={totGiorno.proteine} obiettivo={macroOb?.proteine} colore="var(--prot)" />
              <BarraMacro nome="Grassi" valore={totGiorno.grassi} obiettivo={macroOb?.grassi} colore="var(--gras)" />
            </div>
          </div>
          {senzaProfilo && (
            <p className="hint">
              <button className="link" onClick={() => setScheda("profilo")}>Imposta il tuo obiettivo</button> per sapere quante calorie ti restano ogni giorno.
            </p>
          )}

          {vociGiorno.length === 0 ? (
            <div className="vuoto">
              <div style={{ fontSize: 34 }}>📸</div>
              Nessun pasto {giorno === oggi() ? "oggi" : "in questo giorno"}. Fotografa il prossimo piatto prima di mangiare.
            </div>
          ) : (
            <div className="pasti">
              {PASTI.map((p) => {
                const voci = vociGiorno.filter((v) => v.pasto === p.id);
                if (!voci.length) return null;
                return (
                  <div key={p.id}>
                    <h3 style={{ margin: "10px 0 6px" }}>{p.icona} {p.nome} · {voci.reduce((a, v) => a + somma(v.alimenti, v.fattore).kcal, 0)} kcal</h3>
                    <div className="pasti" style={{ marginTop: 0 }}>
                      {voci.map((v) => (
                        <button key={v.id} className="pasto" style={{ color: "inherit", textAlign: "left", fontWeight: 400 }} onClick={() => { setVoceAperta(v); setAperto("voce"); }}>
                          {v.miniatura ? <img src={v.miniatura} alt="" /> : <span className="senza-foto">{p.icona}</span>}
                          <span className="info">
                            <b>{v.piatto}</b>
                            <span className="hint">{v.ora}{v.fattore !== 1 ? ` · porzione ${nomePorzione(v.fattore)}` : ""}</span>
                          </span>
                          <span className="kcal">{somma(v.alimenti, v.fattore).kcal} kcal</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {scheda === "settimana" && <Settimana voci={archivio.voci} obiettivo={obiettivo} />}

      {scheda === "profilo" && (
        <Obiettivo
          profilo={profilo}
          onSalva={(p) => { salva({ ...archivio, profilo: p }); setScheda("giorno"); }}
          archivio={archivio}
          onImporta={(a) => salva(a)}
          stato={stato}
          onPro={() => setAperto("pro")}
          onGestisci={gestisci}
        />
      )}

      <div className="barra-fissa">
        <div className="dentro">
          <button className="grande" onClick={() => setAperto("aggiungi")}>📷 Fotografa il piatto</button>
        </div>
      </div>

      {aperto === "aggiungi" && (
        <Aggiungi
          giorno={giorno}
          onChiudi={() => setAperto(null)}
          onPagamento={() => setAperto("pro")}
          onRimaste={(n) => setStato((s) => (s ? { ...s, gratisRimaste: n } : s))}
          onSalva={(v) => { salva({ ...archivio, voci: [...archivio.voci, v] }); setAperto(null); }}
        />
      )}
      {aperto === "voce" && voceAperta && (
        <DettaglioVoce
          voce={voceAperta}
          onChiudi={() => setAperto(null)}
          onCambia={(v) => { salva({ ...archivio, voci: archivio.voci.map((x) => (x.id === v.id ? v : x)) }); setAperto(null); }}
          onElimina={() => { salva({ ...archivio, voci: archivio.voci.filter((x) => x.id !== voceAperta.id) }); setAperto(null); }}
        />
      )}
      {aperto === "pro" && <FoglioPro onChiudi={() => setAperto(null)} onPiano={apriPagamento} />}
    </>
  );
}

function Foglio({ titolo, onChiudi, children }: { titolo: string; onChiudi: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onChiudi();
    addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [onChiudi]);
  return (
    <div className="foglio" onClick={(e) => e.target === e.currentTarget && onChiudi()}>
      <div className="foglio-dentro" role="dialog" aria-modal="true" aria-label={titolo}>
        <div className="foglio-testa">
          <h2>{titolo}</h2>
          <button className="chiudi" aria-label="Chiudi" onClick={onChiudi}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ElencoAlimenti({ alimenti, fattore }: { alimenti: Alimento[]; fattore: number }) {
  return (
    <div className="voci">
      {alimenti.map((a, i) => (
        <div className="voce" key={i}>
          <span>
            {a.nome}
            <small>{fattore === 1 ? a.porzione : `${a.porzione} × ${fattore}`} · {Math.round(a.grammi * fattore)} g</small>
          </span>
          <b>{Math.round(a.kcal * fattore)} kcal</b>
        </div>
      ))}
    </div>
  );
}

function Riepilogo({ alimenti, fattore }: { alimenti: Alimento[]; fattore: number }) {
  const t = somma(alimenti, fattore);
  return (
    <div className="cerchio-box" style={{ padding: 14 }}>
      <div>
        <div className="numero-grande" style={{ color: "var(--pomodoro)" }}>{t.kcal}</div>
        <div className="hint">kcal</div>
      </div>
      <div className="macro" style={{ gridTemplateColumns: "repeat(3, 1fr)", textAlign: "center", fontSize: 14 }}>
        <div><b>{t.carboidrati} g</b><div className="hint">carboidrati</div></div>
        <div><b>{t.proteine} g</b><div className="hint">proteine</div></div>
        <div><b>{t.grassi} g</b><div className="hint">grassi</div></div>
      </div>
    </div>
  );
}

function Aggiungi({ giorno, onChiudi, onSalva, onPagamento, onRimaste }: { giorno: string; onChiudi: () => void; onSalva: (v: Voce) => void; onPagamento: () => void; onRimaste: (n: number | null) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const galleria = useRef<HTMLInputElement>(null);
  const [foto, setFoto] = useState<{ grande: string; mini: string } | null>(null);
  const [testo, setTesto] = useState("");
  const [analisi, setAnalisi] = useState<Analisi | null>(null);
  const [fattore, setFattore] = useState(1);
  const [pasto, setPasto] = useState<Pasto>(pastoDaOra());
  const [attesa, setAttesa] = useState(false);
  const [errore, setErrore] = useState<string | null>(null);
  const [correzione, setCorrezione] = useState("");

  async function scegli(f: File | undefined) {
    if (!f) return;
    setErrore(null);
    try {
      const p = await preparaFoto(f);
      setFoto(p);
      await analizza(p.grande, testo);
    } catch {
      setErrore("Non riesco a leggere questa foto. Prova con un'altra.");
    }
  }

  async function analizza(fotoGrande: string | undefined, descrizione: string) {
    setAttesa(true);
    setErrore(null);
    try {
      const r = await fetch("/api/analizza", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ foto: fotoGrande, testo: descrizione }) });
      const d = await r.json().catch(() => ({ errore: "Risposta non valida." }));
      if (r.status === 402) { onPagamento(); return; }
      if (!r.ok) { setErrore(d.errore ?? "Qualcosa è andato storto."); return; }
      if (!d.cibo) { setErrore("Non vedo cibo in questa foto. Inquadra il piatto dall'alto, con buona luce."); return; }
      setAnalisi(d);
      setFattore(1);
      if ("gratisRimaste" in d) onRimaste(d.gratisRimaste);
    } catch {
      setErrore("Connessione assente o lenta. Riprova.");
    } finally {
      setAttesa(false);
    }
  }

  function conferma() {
    if (!analisi) return;
    const ora = new Date();
    onSalva({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      data: giorno,
      ora: `${String(ora.getHours()).padStart(2, "0")}:${String(ora.getMinutes()).padStart(2, "0")}`,
      pasto,
      piatto: analisi.piatto,
      alimenti: analisi.alimenti,
      fattore,
      miniatura: foto?.mini,
    });
  }

  return (
    <Foglio titolo={analisi ? analisi.piatto : "Aggiungi un pasto"} onChiudi={onChiudi}>
      <input ref={input} type="file" accept="image/*" capture="environment" hidden onChange={(e) => scegli(e.target.files?.[0])} />
      <input ref={galleria} type="file" accept="image/*" hidden onChange={(e) => scegli(e.target.files?.[0])} />

      {foto && <img className="anteprima" src={foto.grande} alt="Il tuo piatto" />}

      {attesa && (
        <div className="attesa" aria-live="polite">
          <div className="rotella" />
          <div>Riconosco il piatto e stimo le porzioni…</div>
        </div>
      )}
      {errore && <div className="errore" role="alert">{errore}</div>}

      {!analisi && !attesa && (
        <>
          <div className="azioni" style={{ margin: "12px 0" }}>
            <button className="grande largo" onClick={() => input.current?.click()}>📷 Scatta una foto</button>
            <button className="secondario largo" onClick={() => galleria.current?.click()}>Scegli dalla galleria</button>
          </div>
          <div className="campo">
            <label htmlFor="descr">Oppure scrivi cosa hai mangiato</label>
            <textarea id="descr" value={testo} onChange={(e) => setTesto(e.target.value)} placeholder="Es. un piatto di pasta al pomodoro, 2 fette di pane e una mela" maxLength={600} />
          </div>
          <button className="largo" disabled={testo.trim().length < 3} onClick={() => analizza(undefined, testo)}>Calcola dalle parole</button>
          <p className="hint">Consiglio: fotografa dall&apos;alto, con il piatto intero e una posata vicina per dare la misura.</p>
        </>
      )}

      {analisi && !attesa && (
        <>
          <Riepilogo alimenti={analisi.alimenti} fattore={fattore} />
          <label style={{ marginTop: 14 }}>Quanto ne hai mangiato?</label>
          <div className="porzioni">
            {PORZIONI.map((f) => (
              <button key={f} aria-pressed={fattore === f} onClick={() => setFattore(f)}>{nomePorzione(f)}</button>
            ))}
          </div>
          <ElencoAlimenti alimenti={analisi.alimenti} fattore={fattore} />
          {analisi.nota && <p className="hint">{analisi.nota}</p>}
          {analisi.affidabilita !== "alta" && analisi.domanda && <div className="avviso">Per una stima più precisa: {analisi.domanda}</div>}
          <details style={{ margin: "10px 0" }}>
            <summary className="hint" style={{ cursor: "pointer" }}>Qualcosa non torna? Correggi la stima</summary>
            <textarea value={correzione} onChange={(e) => setCorrezione(e.target.value)} placeholder="Es. erano 2 fette, senza olio, la pasta era integrale" maxLength={600} style={{ marginTop: 8 }} />
            <button className="secondario piccolo" style={{ marginTop: 8 }} disabled={correzione.trim().length < 3} onClick={() => analizza(foto?.grande, [testo, correzione].filter(Boolean).join(". "))}>
              Ricalcola
            </button>
          </details>
          <label>Pasto</label>
          <div className="porzioni">
            {PASTI.map((p) => (
              <button key={p.id} aria-pressed={pasto === p.id} onClick={() => setPasto(p.id)}>{p.icona} {p.nome}</button>
            ))}
          </div>
          <button className="grande largo" onClick={conferma}>Aggiungi al diario</button>
        </>
      )}
    </Foglio>
  );
}

function DettaglioVoce({ voce, onChiudi, onCambia, onElimina }: { voce: Voce; onChiudi: () => void; onCambia: (v: Voce) => void; onElimina: () => void }) {
  const [fattore, setFattore] = useState(voce.fattore);
  return (
    <Foglio titolo={voce.piatto} onChiudi={onChiudi}>
      {voce.miniatura && <img src={voce.miniatura} alt="" style={{ width: 72, height: 72, borderRadius: 12 }} />}
      <Riepilogo alimenti={voce.alimenti} fattore={fattore} />
      <label style={{ marginTop: 14 }}>Porzione</label>
      <div className="porzioni">
        {PORZIONI.map((f) => (
          <button key={f} aria-pressed={fattore === f} onClick={() => setFattore(f)}>{nomePorzione(f)}</button>
        ))}
      </div>
      <ElencoAlimenti alimenti={voce.alimenti} fattore={fattore} />
      <div className="azioni">
        <button className="grande" style={{ flex: 1 }} onClick={() => onCambia({ ...voce, fattore })}>Salva</button>
        <button className="secondario" onClick={onElimina}>Elimina</button>
      </div>
    </Foglio>
  );
}

function Settimana({ voci, obiettivo }: { voci: Voce[]; obiettivo: number }) {
  const giorni = Array.from({ length: 7 }, (_, i) => spostaGiorno(oggi(), i - 6));
  const tot = giorni.map((g) => voci.filter((v) => v.data === g).reduce((a, v) => a + somma(v.alimenti, v.fattore).kcal, 0));
  const max = Math.max(obiettivo, ...tot, 1);
  const conDati = tot.filter((t) => t > 0);
  const media = conDati.length ? Math.round(conDati.reduce((a, b) => a + b, 0) / conDati.length) : 0;
  return (
    <>
      <div className="settimana" aria-label="Calorie degli ultimi 7 giorni">
        {giorni.map((g, i) => (
          <div className="col" key={g}>
            <span>{tot[i] || ""}</span>
            <i className={obiettivo && tot[i] > obiettivo * 1.05 ? "oltre" : ""} style={{ height: `${(tot[i] / max) * 100}%` }} />
            <span>{new Date(g + "T12:00").toLocaleDateString("it-IT", { weekday: "narrow" })}</span>
          </div>
        ))}
      </div>
      <p>
        Media dei giorni registrati: <b>{media} kcal</b>
        {obiettivo ? <> · obiettivo {obiettivo} kcal</> : null}
      </p>
      <p className="hint">Conta la tendenza della settimana, non il singolo giorno: un pranzo fuori o una pizza con gli amici non cambiano nulla.</p>
    </>
  );
}

function Obiettivo({ profilo, onSalva, archivio, onImporta, stato, onPro, onGestisci }: {
  profilo?: Profilo; onSalva: (p: Profilo) => void; archivio: Archivio; onImporta: (a: Archivio) => void; stato: Stato | null; onPro: () => void; onGestisci: () => void;
}) {
  const [p, setP] = useState<Partial<Profilo>>(profilo ?? { sesso: "donna", attivita: "leggera", obiettivo: "perdere" });
  const ok = valido({ ...p, eta: Number(p.eta), altezza: Number(p.altezza), peso: Number(p.peso) });
  const calcolo = ok ? obiettivoKcal({ ...(p as Profilo), eta: Number(p.eta), altezza: Number(p.altezza), peso: Number(p.peso) }) : null;
  const file = useRef<HTMLInputElement>(null);

  function esporta() {
    const blob = new Blob([JSON.stringify(archivio)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `fotocalorie-diario-${oggi()}.json`;
    a.click();
  }
  async function importa(f?: File) {
    if (!f) return;
    try {
      const a = JSON.parse(await f.text());
      if (Array.isArray(a.voci)) onImporta({ versione: 1, profilo: a.profilo, voci: a.voci });
    } catch {}
  }

  return (
    <>
      <h2 style={{ fontSize: 26 }}>Il tuo obiettivo</h2>
      <div className="campi2">
        <div className="campo">
          <label htmlFor="sesso">Sesso</label>
          <select id="sesso" value={p.sesso} onChange={(e) => setP({ ...p, sesso: e.target.value as Profilo["sesso"] })}>
            <option value="donna">Donna</option>
            <option value="uomo">Uomo</option>
          </select>
        </div>
        <div className="campo">
          <label htmlFor="eta">Età</label>
          <input id="eta" type="number" inputMode="numeric" min={18} max={100} value={p.eta ?? ""} onChange={(e) => setP({ ...p, eta: e.target.value as unknown as number })} />
        </div>
        <div className="campo">
          <label htmlFor="altezza">Altezza (cm)</label>
          <input id="altezza" type="number" inputMode="numeric" value={p.altezza ?? ""} onChange={(e) => setP({ ...p, altezza: e.target.value as unknown as number })} />
        </div>
        <div className="campo">
          <label htmlFor="peso">Peso (kg)</label>
          <input id="peso" type="number" inputMode="decimal" value={p.peso ?? ""} onChange={(e) => setP({ ...p, peso: e.target.value as unknown as number })} />
        </div>
      </div>
      <div className="campo">
        <label htmlFor="attivita">Movimento in una settimana tipo</label>
        <select id="attivita" value={p.attivita} onChange={(e) => setP({ ...p, attivita: e.target.value as Profilo["attivita"] })}>
          <option value="sedentaria">Poco: lavoro seduto, niente sport</option>
          <option value="leggera">Un po&apos;: camminate o sport 1-3 volte</option>
          <option value="moderata">Abbastanza: sport 3-5 volte</option>
          <option value="intensa">Molto: sport quasi ogni giorno o lavoro fisico</option>
        </select>
      </div>
      <div className="campo">
        <label htmlFor="obiettivo">Cosa vuoi fare</label>
        <select id="obiettivo" value={p.obiettivo} onChange={(e) => setP({ ...p, obiettivo: e.target.value as Profilo["obiettivo"] })}>
          <option value="perdere">Perdere peso con calma</option>
          <option value="mantenere">Mantenere il peso</option>
          <option value="aumentare">Aumentare la massa</option>
        </select>
      </div>
      {calcolo && (
        <div className="avviso">
          Obiettivo: <b>{calcolo.kcal} kcal al giorno</b> (mantenimento stimato {calcolo.mantenimento} kcal).
          {calcolo.limitato && " Non scendiamo sotto questa soglia: per diete più basse serve il parere di un medico."}
        </div>
      )}
      <button className="grande largo" disabled={!ok} onClick={() => onSalva({ ...(p as Profilo), eta: Number(p.eta), altezza: Number(p.altezza), peso: Number(p.peso) })}>
        Salva obiettivo
      </button>
      <p className="hint">È una stima con la formula di Mifflin-St Jeor. Non è un piano alimentare: se hai patologie, sei in gravidanza o hai avuto disturbi alimentari, parlane con un medico.</p>

      <h2 style={{ fontSize: 22, marginTop: 30 }}>Abbonamento</h2>
      {stato?.pro ? (
        <p>Pro è attivo su questo telefono. <button className="link" onClick={onGestisci}>Gestisci o disdici</button></p>
      ) : (
        <p>
          {stato?.gratisRimaste !== null && stato?.gratisRimaste !== undefined ? `Ti restano ${stato.gratisRimaste} foto gratuite. ` : ""}
          <button className="link" onClick={onPro}>Passa a Pro</button>
        </p>
      )}

      <h2 style={{ fontSize: 22, marginTop: 30 }}>I tuoi dati</h2>
      <p className="hint">Il diario è salvato solo in questo browser. Esportalo ogni tanto, o prima di cambiare telefono.</p>
      <div className="azioni">
        <button className="secondario piccolo" onClick={esporta}>Esporta il diario</button>
        <button className="secondario piccolo" onClick={() => file.current?.click()}>Importa</button>
        <input ref={file} type="file" accept="application/json" hidden onChange={(e) => importa(e.target.files?.[0])} />
      </div>
    </>
  );
}

function FoglioPro({ onChiudi, onPiano }: { onChiudi: () => void; onPiano: (p: "mese" | "anno") => void }) {
  return (
    <Foglio titolo="Fotografa senza limiti" onChiudi={onChiudi}>
      <ul className="elenco-spunte">
        <li>Foto illimitate per tutti i pasti (uso normale, fino a 40 al giorno)</li>
        <li>Correzioni e ricalcoli senza contare le foto</li>
        <li>Diario, obiettivo e settimana</li>
        <li>Disdici quando vuoi, in due clic</li>
      </ul>
      <div className="pro-box">
        <div className="azioni">
          <button className="grande" onClick={() => onPiano("anno")}>29,99 € all&apos;anno</button>
          <button className="secondario" onClick={() => onPiano("mese")}>4,99 € al mese</button>
        </div>
        <p className="hint" style={{ marginBottom: 0 }}>L&apos;annuale costa 2,50 € al mese. Pagamento sicuro con Stripe: carta, Apple Pay o Google Pay. Hai un codice sconto? Lo inserisci nella pagina di pagamento.</p>
      </div>
    </Foglio>
  );
}
