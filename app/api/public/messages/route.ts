import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { messageSchema } from "@/lib/validators/message";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const json = (await req.json().catch(() => null)) as unknown;
  const parsed = messageSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation error", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { name, phone, email, subject, message } = parsed.data;

  await prisma.message.create({
    data: {
      name,
      phone,
      email: email ? email : null,
      subject,
      message
    }
  });

  return NextResponse.json({ ok: true });
}

