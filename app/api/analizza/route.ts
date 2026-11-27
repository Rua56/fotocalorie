import { NextResponse } from "next/server";
import { aiDisponibile, analizzaPasto } from "../../../lib/ai";
import { cookie, cookieGratis, cookiePro, COOKIE_PRO, GRATIS_GIORNO_IP, GRATIS_TOTALI, gratisUsate, pagamentiAttivi, PRO_GIORNO, statoPro } from "../../../lib/pro";
import { LIMITI } from "../../../lib/tipi";

export const runtime = "nodejs";
export const maxDuration = 90;

// Contatori in memoria: valgono per singola istanza, bastano a frenare gli abusi.
const finestre = new Map<string, number[]>();
function conta(chiave: string, durata: number): number {
  const ora = Date.now();
  const recenti = (finestre.get(chiave) ?? []).filter((t) => ora - t < durata);
  finestre.set(chiave, recenti);
  return recenti.length;
}
const segna = (chiave: string) => finestre.get(chiave)?.push(Date.now()) ?? finestre.set(chiave, [Date.now()]);
const errore = (msg: string, status = 400) => NextResponse.json({ errore: msg }, { status });

// La foto e la descrizione vengono elaborate in memoria e non vengono salvate.
export async function POST(req: Request) {
  if (!aiDisponibile()) return errore("L'analisi delle foto non è ancora attiva. Riprova tra poco.", 503);
  const corpo = await req.json().catch(() => null);
  if (!corpo) return errore("Richiesta non valida.");

  const testo = String(corpo.testo ?? "").trim();
  const foto = String(corpo.foto ?? "");
  let fotoBase64: string | undefined;
  let tipoFoto: "image/jpeg" | "image/png" | "image/webp" = "image/jpeg";
  if (foto) {
    const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(foto);
    if (!m) return errore("Formato della foto non valido.");
    tipoFoto = m[1] as typeof tipoFoto;
    fotoBase64 = m[2];
    if (fotoBase64.length * 0.75 > LIMITI.fotoByte) return errore("La foto è troppo grande.");
  }
  if (!fotoBase64 && testo.length < 3) return errore("Scatta una foto del piatto o scrivi cosa hai mangiato.");
  if (testo.length > LIMITI.caratteriTesto) return errore("La descrizione è troppo lunga.");

  // Prove automatiche della qualità: con il segreto giusto non contano come analisi gratuite.
  const segreto = process.env.PROVA_SEGRETO;
  const prova = Boolean(segreto && segreto.length >= 24 && req.headers.get("x-prova") === segreto);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "sconosciuto";
  if (!prova && conta(`ora:${ip}`, 3_600_000) >= LIMITI.richiesteOra) return errore("Troppe richieste in poco tempo. Riprova tra qualche minuto.", 429);

  const stato = prova ? { attivo: true, subId: null, rinnovaCookie: false, annullaCookie: false } : pagamentiAttivi() ? await statoPro(req) : { attivo: true, subId: null, rinnovaCookie: false, annullaCookie: false };
  const usate = stato.attivo ? 0 : gratisUsate(req);
  if (stato.attivo && stato.subId && conta(`pro:${stato.subId}`, 86_400_000) >= PRO_GIORNO) {
    return errore("Hai raggiunto il limite giornaliero. Riprendi domani o scrivici.", 429);
  }
  if (!stato.attivo && (usate >= GRATIS_TOTALI || conta(`gratis:${ip}`, 86_400_000) >= GRATIS_GIORNO_IP)) {
    return NextResponse.json({ errore: `Hai usato le ${GRATIS_TOTALI} analisi gratuite. Con Pro fotografi tutti i pasti che vuoi.`, pagamento: true }, { status: 402 });
  }

  segna(`ora:${ip}`);
  try {
    const analisi = await analizzaPasto({ fotoBase64, tipoFoto, testo });
    const res = NextResponse.json({ ...analisi, gratisRimaste: stato.attivo ? null : Math.max(0, GRATIS_TOTALI - usate - 1) });
    if (stato.attivo && stato.subId) segna(`pro:${stato.subId}`);
    if (!stato.attivo && analisi.cibo) {
      segna(`gratis:${ip}`);
      res.headers.append("Set-Cookie", cookieGratis(usate + 1));
    }
    if (stato.rinnovaCookie && stato.subId) res.headers.append("Set-Cookie", cookiePro(stato.subId));
    if (stato.annullaCookie) res.headers.append("Set-Cookie", cookie(COOKIE_PRO, "", 0));
    return res;
  } catch (e) {
    console.error(e);
    return errore("Non sono riuscito ad analizzare il pasto. Riprova tra poco.", 500);
  }
}
