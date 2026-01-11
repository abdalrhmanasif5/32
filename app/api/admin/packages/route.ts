import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/guards";
import { packageSchema } from "@/lib/validators/package";

export const runtime = "nodejs";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const packages = await prisma.package.findMany();
  return NextResponse.json({ packages });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = (await req.json().catch(() => null)) as unknown;
  const parsed = packageSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation error", issues: parsed.error.flatten() }, { status: 400 });
  }

  const created = await prisma.package.create({
    data: {
      ...parsed.data,
      featuresAr: parsed.data.featuresAr,
      featuresEn: parsed.data.featuresEn
    }
  });
  return NextResponse.json({ ok: true, package: created });
}

