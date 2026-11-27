import { createHmac, timingSafeEqual } from "node:crypto";

// Abbonamento Pro con Stripe Checkout. Il codice del creator finisce nei metadati dell'abbonamento (per pagare il 50%).
// Niente account né database: dopo il pagamento il server verifica
// la sessione su Stripe e salva nel browser un cookie firmato con l'id dell'abbonamento.
// Ogni due giorni lo stato dell'abbonamento viene ricontrollato su Stripe (disdetta, pagamento fallito).

export const PIANI = {
  mese: { centesimi: 499, intervallo: "month", nome: "Pro mensile" },
  anno: { centesimi: 2999, intervallo: "year", nome: "Pro annuale" },
} as const;
export type Piano = keyof typeof PIANI;

export const GRATIS_TOTALI = 5; // analisi gratuite per provare (non si rinnovano)
export const GRATIS_GIORNO_IP = 8; // tetto per IP, frena chi cancella i cookie
export const PRO_GIORNO = 40; // uso corretto per abbonato: 40 foto al giorno
const RICONTROLLO = 2 * 86_400_000;

export const COOKIE_PRO = "fc_pro";
export const COOKIE_GRATIS = "fc_gratis";

export const pagamentiAttivi = () => Boolean(process.env.STRIPE_SECRET_KEY);

function segreto(): string {
  const base = process.env.PASS_SECRET || process.env.STRIPE_SECRET_KEY;
  if (!base) throw new Error("Manca STRIPE_SECRET_KEY");
  return createHmac("sha256", "fotocalorie").update(base).digest("hex");
}

const firma = (dato: string) => createHmac("sha256", segreto()).update(dato).digest("base64url");

export function firmato(dato: string): string {
  return `${dato}.${firma(dato)}`;
}

export function verificato(valore: string | undefined): string | null {
  if (!valore) return null;
  const i = valore.lastIndexOf(".");
  if (i < 0) return null;
  const dato = valore.slice(0, i);
  const a = Buffer.from(valore.slice(i + 1));
  const b = Buffer.from(firma(dato));
  return a.length === b.length && timingSafeEqual(a, b) ? dato : null;
}

export function leggiCookie(req: Request, nome: string): string | undefined {
  const riga = req.headers.get("cookie") ?? "";
  for (const parte of riga.split(";")) {
    const [k, ...v] = parte.trim().split("=");
    if (k === nome) return decodeURIComponent(v.join("="));
  }
}

export function cookie(nome: string, valore: string, secondi: number): string {
  return `${nome}=${encodeURIComponent(valore)}; Path=/; Max-Age=${secondi}; HttpOnly; Secure; SameSite=Lax`;
}

export const cookiePro = (subId: string) => cookie(COOKIE_PRO, firmato(`${subId}:${Date.now() + RICONTROLLO}`), 400 * 86_400);

/** Analisi gratuite già usate in questo browser. */
export function gratisUsate(req: Request): number {
  return Number(verificato(leggiCookie(req, COOKIE_GRATIS))) || 0;
}

export const cookieGratis = (usate: number) => cookie(COOKIE_GRATIS, firmato(String(usate)), 400 * 86_400);

/** Codice del creator che ha portato il cliente (link ?c=nome): solo lettere, numeri e trattini. */
export const COOKIE_CREATOR = "fc_creator";
export const pulisciCodice = (c: string | null | undefined) => (c ?? "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 30);

async function stripe(percorso: string, corpo?: URLSearchParams) {
  const res = await fetch(`https://api.stripe.com/v1/${percorso}`, {
    method: corpo ? "POST" : "GET",
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
    body: corpo,
  });
  const dati = await res.json();
  if (!res.ok) throw new Error(dati?.error?.message ?? `Stripe ${res.status}`);
  return dati;
}

const ATTIVI = new Set(["active", "trialing", "past_due"]);

export type StatoPro = { attivo: boolean; subId: string | null; rinnovaCookie: boolean; annullaCookie: boolean };

/** Legge il cookie Pro; se il controllo è scaduto, ricontrolla l'abbonamento su Stripe. */
export async function statoPro(req: Request): Promise<StatoPro> {
  const dato = verificato(leggiCookie(req, COOKIE_PRO));
  if (!dato) return { attivo: false, subId: null, rinnovaCookie: false, annullaCookie: false };
  const [subId, fino] = dato.split(":");
  if (Number(fino) > Date.now()) return { attivo: true, subId, rinnovaCookie: false, annullaCookie: false };
  try {
    const sub = await stripe(`subscriptions/${encodeURIComponent(subId)}`);
    const attivo = ATTIVI.has(sub.status);
    return { attivo, subId, rinnovaCookie: attivo, annullaCookie: !attivo };
  } catch (e) {
    // Stripe irraggiungibile: meglio non bloccare un abbonato, riprova al prossimo giro.
    console.error(e);
    return { attivo: true, subId, rinnovaCookie: false, annullaCookie: false };
  }
}

export async function creaCheckout(piano: Piano, origine: string, creator = ""): Promise<string> {
  const p = PIANI[piano];
  const corpo = new URLSearchParams({
    mode: "subscription",
    locale: "it",
    success_url: `${origine}/api/pro?sid={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origine}/diario?pagamento=annullato`,
    allow_promotion_codes: "true",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": String(p.centesimi),
    "line_items[0][price_data][recurring][interval]": p.intervallo,
    "line_items[0][price_data][product_data][name]": `FotoCalorie · ${p.nome}`,
    "metadata[piano]": piano,
    "metadata[creator]": creator,
    "subscription_data[metadata][app]": "fotocalorie",
    "subscription_data[metadata][creator]": creator,
    "subscription_data[description]": `FotoCalorie · ${p.nome}`,
  });
  const sessione = await stripe("checkout/sessions", corpo);
  return sessione.url;
}

/** Dal link di ritorno di Stripe all'id dell'abbonamento, se è attivo. */
export async function abbonamentoDaSessione(sid: string): Promise<string | null> {
  if (!/^cs_[A-Za-z0-9_]+$/.test(sid)) return null;
  const s = await stripe(`checkout/sessions/${sid}?expand[]=subscription`);
  if (s.status !== "complete" || s.mode !== "subscription" || !s.subscription) return null;
  return ATTIVI.has(s.subscription.status) ? s.subscription.id : null;
}

/** Pagina di Stripe per gestire o disdire l'abbonamento. */
export async function portaleClienti(subId: string, ritorno: string): Promise<string> {
  const sub = await stripe(`subscriptions/${encodeURIComponent(subId)}`);
  const corpo = new URLSearchParams({ customer: sub.customer, return_url: ritorno, locale: "it" });
  const sessione = await stripe("billing_portal/sessions", corpo);
  return sessione.url;
}
