import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Liest das Land aus dem Vercel-Header und legt es als Cookie ab. Die Altersabfrage
// verlangt damit 21+ für Besucher aus den USA und 18+ für alle anderen.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const country = request.headers.get("x-vercel-ip-country") ?? "";
  const region = country.toUpperCase() === "US" ? "us" : "row";
  if (request.cookies.get("cc_region")?.value !== region) {
    response.cookies.set("cc_region", region, { path: "/", sameSite: "lax", maxAge: 60 * 60 * 24 });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logos/|.*\\.(?:png|jpg|svg|ico|webp)$).*)"],
};
