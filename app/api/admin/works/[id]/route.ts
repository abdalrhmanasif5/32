import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/guards";
import { workSchema } from "@/lib/validators/work";

export const runtime = "nodejs";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const work = await prisma.work.findUnique({
    where: { id: params.id },
    include: { images: { orderBy: { order: "asc" } } }
  });
  if (!work) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ work });
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = (await req.json().catch(() => null)) as unknown;
  const parsed = workSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation error", issues: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;

  const updated = await prisma.work.update({
    where: { id: params.id },
    data: {
      titleAr: data.titleAr,
      titleEn: data.titleEn,
      slug: data.slug,
      category: data.category,
      location: data.location,
      year: data.year,
      descriptionAr: data.descriptionAr,
      descriptionEn: data.descriptionEn,
      coverImage: data.coverImage
    }
  });

  await prisma.workImage.deleteMany({ where: { workId: params.id } });
  if (data.gallery.length) {
    const sorted = data.gallery
      .slice()
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    await prisma.workImage.createMany({
      data: sorted.map((g, idx) => ({
        workId: params.id,
        imagePath: g.imagePath,
        order: idx,
        captionAr: g.captionAr ? g.captionAr : null,
        captionEn: g.captionEn ? g.captionEn : null,
        durationTextAr: g.durationTextAr ? g.durationTextAr : null,
        durationTextEn: g.durationTextEn ? g.durationTextEn : null,
        takenAt: g.takenAt ? new Date(g.takenAt) : null
      }))
    });
  }

  return NextResponse.json({ ok: true, work: updated });
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.work.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}

