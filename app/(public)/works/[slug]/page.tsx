import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/db";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WorkGalleryLightbox } from "@/components/site/work-gallery-lightbox";

export const dynamic = "force-dynamic";

export default async function WorkDetailsPage({
  params
}: {
  params: { slug: string };
}) {
  const work = await prisma.work.findUnique({
    where: { slug: params.slug },
    include: { images: { orderBy: { order: "asc" } } }
  });

  if (!work) return notFound();

  return (
    <div className="container py-10">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge>{work.category}</Badge>
            <div className="text-xs text-muted-foreground">
              {work.location} • {work.year}
            </div>
          </div>
          <div className="mt-3 text-3xl font-semibold">{work.titleAr}</div>
          <div className="mt-2 text-sm text-muted-foreground">{work.titleEn}</div>
        </div>
        <Button asChild>
          <Link href={`/contact?work=${encodeURIComponent(work.titleAr)}`}>
            اطلب مثل هذا المشروع
          </Link>
        </Button>
      </div>

      <Card className="glass overflow-hidden">
        <div className="relative aspect-[16/7] w-full">
          <Image
            src={work.coverImage}
            alt={work.titleAr}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Card className="glass p-6">
            <div className="text-sm font-semibold">وصف المشروع</div>
            <div className="mt-3 whitespace-pre-line text-sm text-muted-foreground">
              {work.descriptionAr}
            </div>
          </Card>

          <Card className="glass mt-6 p-6">
            <div className="text-sm font-semibold">المعرض</div>
            <div className="mt-4">
              <WorkGalleryLightbox
                items={work.images.map((img) => ({
                  imagePath: img.imagePath,
                  captionAr: img.captionAr,
                  durationTextAr: img.durationTextAr,
                  takenAt: img.takenAt ? img.takenAt.toISOString() : null
                }))}
              />
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="glass p-6">
            <div className="text-sm font-semibold">تفاصيل</div>
            <div className="mt-4 grid gap-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">الموقع</span>
                <span className="text-white">{work.location}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">السنة</span>
                <span className="text-white">{work.year}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">التصنيف</span>
                <span className="text-white">{work.category}</span>
              </div>
            </div>
          </Card>

          <Card className="glass mt-6 p-6">
            <div className="text-sm font-semibold">جاهز لمشروع مشابه؟</div>
            <div className="mt-2 text-sm text-muted-foreground">
              أرسل تفاصيلك وسنقترح خطة تنفيذ وتسعير مناسب.
            </div>
            <div className="mt-4">
              <Button asChild className="w-full">
                <Link href={`/contact?work=${encodeURIComponent(work.titleAr)}`}>
                  تواصل الآن
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

