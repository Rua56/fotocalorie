import { NextResponse } from "next/server";
import { COOKIE_PRO, leggiCookie, portaleClienti, verificato } from "../../../lib/pro";

export const runtime = "nodejs";

// Apre la pagina Stripe per cambiare carta, scaricare le ricevute o disdire.
export async function POST(req: Request) {
  const subId = verificato(leggiCookie(req, COOKIE_PRO))?.split(":")[0];
  if (!subId) return NextResponse.json({ errore: "In questo telefono non risulta un abbonamento Pro." }, { status: 404 });
  try {
    return NextResponse.json({ url: await portaleClienti(subId, `${new URL(req.url).origin}/diario`) });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ errore: "Non riesco ad aprire la gestione dell'abbonamento. Scrivici e lo facciamo noi." }, { status: 502 });
  }
}
