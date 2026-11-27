import { NextResponse, type NextRequest } from "next/server";

// Link dei creator: ?c=nome salva il codice per 60 giorni, così l'abbonamento viene attribuito a chi ha portato il cliente.
export function middleware(req: NextRequest) {
  const c = req.nextUrl.searchParams.get("c");
  if (!c) return NextResponse.next();
  const codice = c.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 30);
  const res = NextResponse.next();
  if (codice) res.cookies.set("fc_creator", codice, { maxAge: 60 * 86_400, path: "/", httpOnly: true, secure: true, sameSite: "lax" });
  return res;
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
