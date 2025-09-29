// middleware.ts

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { sign, verify } from "./utils/auth";

const USER = process.env.AUTH_USER!;
const PASS = process.env.AUTH_PASS!;
const SECRET = process.env.AUTH_SECRET!;

export async function middleware(req: NextRequest) {
  // 1. Check cookie
  const cookie = req.cookies.get("auth");
  if (cookie && (await verify(cookie.value, SECRET)) === "ok") {
    return NextResponse.next();
  }

  // 2. Check Basic Auth
  const basicAuth = req.headers.get("authorization");
  if (basicAuth) {
    const authValue = basicAuth.split(" ")[1];
    const [user, pass] = atob(authValue).split(":");

    if (user === USER && pass === PASS) {
      const res = NextResponse.next();
      res.cookies.set("auth", await sign("ok", SECRET), {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 60 * 60 * 24, // 1 dia
      });
      return res;
    }
  }

  // 3. Unauthorized → pede login
  return new NextResponse("Auth required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Secure Area"',
    },
  });
}

export const config = {
  matcher: "/:path*",
};
