import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const works = await prisma.work.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      slug: true,
      titleAr: true,
      location: true,
      year: true,
      category: true,
      coverImage: true
    }
  });
  return NextResponse.json({ works });
}

