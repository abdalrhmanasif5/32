import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/guards";
import { addonSchema } from "@/lib/validators/addon";

export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const addon = await prisma.addon.findUnique({ where: { id: params.id } });
  if (!addon) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ addon });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = (await req.json().catch(() => null)) as unknown;
  const parsed = addonSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation error", issues: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await prisma.addon.update({ where: { id: params.id }, data: parsed.data });
  return NextResponse.json({ ok: true, addon: updated });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.addon.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}

