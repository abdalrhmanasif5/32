"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowUp, ArrowDown, Trash2 } from "lucide-react";

import { workSchema, type WorkInput } from "@/lib/validators/work";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { UploadDropzone } from "@/components/admin/upload-dropzone";

export function WorkForm({
  mode,
  workId
}: {
  mode: "create" | "edit";
  workId?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(mode === "edit");

  const form = useForm<WorkInput>({
    resolver: zodResolver(workSchema),
    defaultValues: {
      titleAr: "",
      titleEn: "",
      slug: "",
      category: "تشطيب",
      location: "",
      year: new Date().getFullYear(),
      descriptionAr: "",
      descriptionEn: "",
      coverImage: "",
      gallery: []
    }
  });

  const cover = form.watch("coverImage");
  const gallery = useFieldArray({ control: form.control, name: "gallery" });
  // keep a reactive view of values for rendering thumbnails
  const galleryValues = form.watch("gallery");

  useEffect(() => {
    if (mode !== "edit" || !workId) return;
    (async () => {
      setLoading(true);
      const res = await fetch(`/api/admin/works/${workId}`, { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as any;
      if (!res.ok || !data?.work) {
        toast.error("تعذر تحميل بيانات العمل");
        setLoading(false);
        return;
      }
      const w = data.work;
      form.reset({
        titleAr: w.titleAr,
        titleEn: w.titleEn,
        slug: w.slug,
        category: w.category,
        location: w.location,
        year: w.year,
        descriptionAr: w.descriptionAr,
        descriptionEn: w.descriptionEn,
        coverImage: w.coverImage,
        gallery: (w.images ?? []).map((x: any) => ({
          imagePath: x.imagePath,
          captionAr: x.captionAr ?? "",
          captionEn: x.captionEn ?? "",
          durationTextAr: x.durationTextAr ?? "",
          durationTextEn: x.durationTextEn ?? "",
          takenAt: x.takenAt ? new Date(x.takenAt).toISOString().slice(0, 10) : "",
          order: x.order ?? 0
        }))
      });
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, workId]);

  const title = useMemo(
    () => (mode === "create" ? "إضافة عمل" : "تعديل عمل"),
    [mode]
  );

  async function onSubmit(values: WorkInput) {
    const url =
      mode === "create" ? "/api/admin/works" : `/api/admin/works/${workId}`;
    const method = mode === "create" ? "POST" : "PATCH";
    const res = await fetch(url, {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values)
    });

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as any;
      toast.error(data?.error || "تعذر حفظ البيانات");
      return;
    }
    toast.success("تم الحفظ");
    router.push("/admin/works");
    router.refresh();
  }

  return (
    <div>
      <div className="mb-6">
        <div className="text-2xl font-semibold">{title}</div>
        <div className="mt-2 text-sm text-muted-foreground">
          {mode === "create"
            ? "أضف بيانات العمل وارفع الصور."
            : "قم بتعديل البيانات واحفظ."}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="glass p-6">
            {loading ? (
              <div className="text-sm text-muted-foreground">جارٍ التحميل...</div>
            ) : (
              <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>العنوان (عربي)</Label>
                    <Input {...form.register("titleAr")} />
                  </div>
                  <div className="space-y-2">
                    <Label>العنوان (English)</Label>
                    <Input {...form.register("titleEn")} />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Slug</Label>
                    <Input dir="ltr" {...form.register("slug")} />
                    <div className="text-xs text-muted-foreground">
                      مثال: modern-commercial-facade
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>التصنيف</Label>
                    <Input {...form.register("category")} />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>الموقع</Label>
                    <Input {...form.register("location")} />
                  </div>
                  <div className="space-y-2">
                    <Label>السنة</Label>
                    <Input
                      type="number"
                      {...form.register("year", { valueAsNumber: true })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>الوصف (عربي)</Label>
                  <Textarea {...form.register("descriptionAr")} />
                </div>
                <div className="space-y-2">
                  <Label>الوصف (English)</Label>
                  <Textarea dir="ltr" {...form.register("descriptionEn")} />
                </div>

                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? "جارٍ الحفظ..." : "حفظ"}
                </Button>
              </form>
            )}
          </Card>
        </div>

        <div className="space-y-4">
          <UploadDropzone
            multiple={false}
            onUploaded={(paths) => form.setValue("coverImage", paths[0] ?? "")}
          />
          <Card className="glass p-4">
            <div className="text-sm font-semibold">صورة الغلاف</div>
            <div className="mt-3">
              {cover ? (
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
                  <Image src={cover} alt="cover" fill className="object-cover" />
                </div>
              ) : (
                <div className="text-xs text-muted-foreground">لم يتم رفع غلاف بعد.</div>
              )}
            </div>
          </Card>

          <UploadDropzone
            multiple
            onUploaded={(paths) =>
              gallery.append(
                paths.map((p) => ({
                  imagePath: p,
                  captionAr: "",
                  captionEn: "",
                  durationTextAr: "",
                  durationTextEn: "",
                  takenAt: "",
                  order: gallery.fields.length
                }))
              )
            }
          />
          <Card className="glass p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold">معرض الصور</div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => gallery.replace([])}
              >
                مسح
              </Button>
            </div>
            <div className="mt-4 space-y-3">
              {gallery.fields.length ? (
                gallery.fields.map((f, idx) => (
                  <div key={f.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="flex gap-3">
                      <div className="relative h-20 w-20 overflow-hidden rounded-lg border border-white/10">
                        <Image
                          src={(galleryValues?.[idx] as any)?.imagePath ?? (f as any).imagePath}
                          alt="gallery"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="truncate text-xs text-muted-foreground" dir="ltr">
                            {(galleryValues?.[idx] as any)?.imagePath ?? (f as any).imagePath}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              size="icon"
                              variant="outline"
                              disabled={idx === 0}
                              onClick={() => gallery.swap(idx, idx - 1)}
                              aria-label="move up"
                            >
                              <ArrowUp className="h-4 w-4" />
                            </Button>
                            <Button
                              type="button"
                              size="icon"
                              variant="outline"
                              disabled={idx === gallery.fields.length - 1}
                              onClick={() => gallery.swap(idx, idx + 1)}
                              aria-label="move down"
                            >
                              <ArrowDown className="h-4 w-4" />
                            </Button>
                            <Button
                              type="button"
                              size="icon"
                              variant="destructive"
                              onClick={() => gallery.remove(idx)}
                              aria-label="remove image"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="mt-3 grid gap-3 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>وصف الصورة (عربي)</Label>
                            <Input {...form.register(`gallery.${idx}.captionAr` as const)} />
                          </div>
                          <div className="space-y-2">
                            <Label>Description (English)</Label>
                            <Input dir="ltr" {...form.register(`gallery.${idx}.captionEn` as const)} />
                          </div>
                        </div>

                        <div className="mt-3 grid gap-3 md:grid-cols-3">
                          <div className="space-y-2">
                            <Label>كم استغرق (عربي)</Label>
                            <Input placeholder="مثال: ٣ أسابيع" {...form.register(`gallery.${idx}.durationTextAr` as const)} />
                          </div>
                          <div className="space-y-2">
                            <Label>Duration (English)</Label>
                            <Input dir="ltr" placeholder="e.g. 3 weeks" {...form.register(`gallery.${idx}.durationTextEn` as const)} />
                          </div>
                          <div className="space-y-2">
                            <Label>تاريخ العمل</Label>
                            <Input type="date" {...form.register(`gallery.${idx}.takenAt` as const)} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-muted-foreground">
                  لم يتم رفع صور للمعرض بعد.
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

