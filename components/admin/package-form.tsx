"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { packageSchema, type PackageInput } from "@/lib/validators/package";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

function linesToArray(v: string) {
  return v
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function arrayToLines(v: unknown) {
  if (!Array.isArray(v)) return "";
  return v.join("\n");
}

export function PackageForm({
  mode,
  id
}: {
  mode: "create" | "edit";
  id?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(mode === "edit");

  const form = useForm<PackageInput>({
    resolver: zodResolver(packageSchema),
    defaultValues: {
      nameAr: "",
      nameEn: "",
      priceTextAr: "",
      priceTextEn: "",
      featuresAr: [],
      featuresEn: [],
      isPopular: false
    }
  });

  const title = useMemo(
    () => (mode === "create" ? "إضافة باقة" : "تعديل باقة"),
    [mode]
  );

  useEffect(() => {
    if (mode !== "edit" || !id) return;
    (async () => {
      setLoading(true);
      const res = await fetch(`/api/admin/packages/${id}`, { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as any;
      if (!res.ok || !data?.package) {
        toast.error("تعذر تحميل الباقة");
        setLoading(false);
        return;
      }
      const p = data.package;
      form.reset({
        nameAr: p.nameAr,
        nameEn: p.nameEn,
        priceTextAr: p.priceTextAr,
        priceTextEn: p.priceTextEn,
        featuresAr: (p.featuresAr as any) ?? [],
        featuresEn: (p.featuresEn as any) ?? [],
        isPopular: !!p.isPopular
      });
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, id]);

  async function onSubmit(values: PackageInput) {
    const url = mode === "create" ? "/api/admin/packages" : `/api/admin/packages/${id}`;
    const method = mode === "create" ? "POST" : "PATCH";
    const res = await fetch(url, {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values)
    });
    if (!res.ok) {
      toast.error("تعذر حفظ الباقة");
      return;
    }
    toast.success("تم الحفظ");
    router.push("/admin/packages");
    router.refresh();
  }

  return (
    <div>
      <div className="mb-6">
        <div className="text-2xl font-semibold">{title}</div>
        <div className="mt-2 text-sm text-muted-foreground">
          {mode === "create" ? "إضافة باقة جديدة." : "تعديل بيانات الباقة."}
        </div>
      </div>

      <Card className="glass p-6">
        {loading ? (
          <div className="text-sm text-muted-foreground">جارٍ التحميل...</div>
        ) : (
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>الاسم (عربي)</Label>
                <Input {...form.register("nameAr")} />
              </div>
              <div className="space-y-2">
                <Label>Name (English)</Label>
                <Input dir="ltr" {...form.register("nameEn")} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>السعر (عربي)</Label>
                <Input {...form.register("priceTextAr")} />
              </div>
              <div className="space-y-2">
                <Label>Price (English)</Label>
                <Input dir="ltr" {...form.register("priceTextEn")} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>المزايا (عربي) — سطر لكل ميزة</Label>
                <Textarea
                  value={arrayToLines(form.watch("featuresAr"))}
                  onChange={(e) => form.setValue("featuresAr", linesToArray(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label>Features (English) — one per line</Label>
                <Textarea
                  dir="ltr"
                  value={arrayToLines(form.watch("featuresEn"))}
                  onChange={(e) => form.setValue("featuresEn", linesToArray(e.target.value))}
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#7B4EFF]"
                checked={!!form.watch("isPopular")}
                onChange={(e) => form.setValue("isPopular", e.target.checked)}
              />
              الأكثر طلباً
            </label>

            <Button className="w-full" type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "جارٍ الحفظ..." : "حفظ"}
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}

