import { NextResponse } from "next/server";
import { abbonamentoDaSessione, cookie, COOKIE_PRO, cookiePro, GRATIS_TOTALI, gratisUsate, pagamentiAttivi, statoPro } from "../../../lib/pro";

export const runtime = "nodejs";

// Senza parametri: stato del browser (Pro o analisi gratuite rimaste).
// Con ?sid=: ritorno da Stripe Checkout. Lo stesso link riattiva Pro su un altro telefono finché l'abbonamento è attivo.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const sid = url.searchParams.get("sid");

  if (!sid) {
    if (!pagamentiAttivi()) return NextResponse.json({ pagamenti: false, pro: false, gratisRimaste: null });
    const stato = await statoPro(req);
    const res = NextResponse.json({ pagamenti: true, pro: stato.attivo, gratisRimaste: stato.attivo ? null : Math.max(0, GRATIS_TOTALI - gratisUsate(req)) });
    if (stato.rinnovaCookie && stato.subId) res.headers.append("Set-Cookie", cookiePro(stato.subId));
    if (stato.annullaCookie) res.headers.append("Set-Cookie", cookie(COOKIE_PRO, "", 0));
    return res;
  }

  try {
    const subId = await abbonamentoDaSessione(sid);
    if (!subId) return NextResponse.redirect(new URL("/diario?pagamento=non-valido", url));
    const res = NextResponse.redirect(new URL(`/diario?pagamento=ok&sid=${encodeURIComponent(sid)}`, url));
    res.headers.append("Set-Cookie", cookiePro(subId));
    return res;
  } catch (e) {
    console.error(e);
    return NextResponse.redirect(new URL("/diario?pagamento=errore", url));
  }
}
