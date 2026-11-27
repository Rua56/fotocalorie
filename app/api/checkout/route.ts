import { NextResponse } from "next/server";
import { COOKIE_CREATOR, creaCheckout, leggiCookie, pagamentiAttivi, PIANI, pulisciCodice, type Piano } from "../../../lib/pro";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!pagamentiAttivi()) return NextResponse.json({ errore: "Pagamenti non ancora attivi." }, { status: 503 });
  const { piano } = await req.json().catch(() => ({}));
  if (!(piano in PIANI)) return NextResponse.json({ errore: "Piano non valido." }, { status: 400 });
  try {
    const creator = pulisciCodice(leggiCookie(req, COOKIE_CREATOR));
    return NextResponse.json({ url: await creaCheckout(piano as Piano, new URL(req.url).origin, creator) });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ errore: "Non riesco ad aprire il pagamento. Riprova tra poco." }, { status: 502 });
  }
}
