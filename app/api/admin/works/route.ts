import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/guards";
import { workSchema } from "@/lib/validators/work";

export const runtime = "nodejs";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const works = await prisma.work.findMany({
    orderBy: { createdAt: "desc" },
    include: { images: { orderBy: { order: "asc" } } }
  });
  return NextResponse.json({ works });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = (await req.json().catch(() => null)) as unknown;
  const parsed = workSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation error", issues: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;

  const created = await prisma.work.create({
    data: {
      titleAr: data.titleAr,
      titleEn: data.titleEn,
      slug: data.slug,
      category: data.category,
      location: data.location,
      year: data.year,
      descriptionAr: data.descriptionAr,
      descriptionEn: data.descriptionEn,
      coverImage: data.coverImage,
      images: {
        create: data.gallery
          .slice()
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((g, idx) => ({
            imagePath: g.imagePath,
            order: idx,
            captionAr: g.captionAr ? g.captionAr : null,
            captionEn: g.captionEn ? g.captionEn : null,
            durationTextAr: g.durationTextAr ? g.durationTextAr : null,
            durationTextEn: g.durationTextEn ? g.durationTextEn : null,
            takenAt: g.takenAt ? new Date(g.takenAt) : null
          }))
      }
    },
    include: { images: true }
  });

  return NextResponse.json({ ok: true, work: created });
}

