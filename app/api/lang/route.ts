import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | { lang?: "ar" | "en" }
    | null;
  const lang = body?.lang === "en" ? "en" : "ar";

  const res = NextResponse.json({ ok: true, lang });
  res.cookies.set("lang", lang, {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365
  });
  return res;
}

