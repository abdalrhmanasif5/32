import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/guards";
import { getSetting, setSetting, DEFAULT_SETTINGS } from "@/lib/settings";
import { settingsSchema } from "@/lib/validators/settings";

export const runtime = "nodejs";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const contact = await getSetting("contact", DEFAULT_SETTINGS.contact);
  const hero = await getSetting("hero", DEFAULT_SETTINGS.hero);
  const stats = await getSetting("stats", DEFAULT_SETTINGS.stats);
  const services = await getSetting("services", DEFAULT_SETTINGS.services);
  return NextResponse.json({ contact, hero, stats, services });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = (await req.json().catch(() => null)) as unknown;
  const parsed = settingsSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation error", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { contact, hero, stats, services } = parsed.data;
  await Promise.all([
    setSetting("contact", contact),
    setSetting("hero", hero),
    setSetting("stats", stats),
    setSetting("services", services)
  ]);
  return NextResponse.json({ ok: true });
}

