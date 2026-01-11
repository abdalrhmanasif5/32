import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/guards";

export const runtime = "nodejs";

export async function PATCH(_req: Request, { params }: { params: { id: string } }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const updated = await prisma.message.update({
    where: { id: params.id },
    data: { isRead: true }
  });
  return NextResponse.json({ ok: true, message: updated });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.message.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}

