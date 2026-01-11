"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { addonSchema, type AddonInput } from "@/lib/validators/addon";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function AddonForm({ mode, id }: { mode: "create" | "edit"; id?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(mode === "edit");

  const form = useForm<AddonInput>({
    resolver: zodResolver(addonSchema),
    defaultValues: {
      titleAr: "",
      titleEn: "",
      priceTextAr: "",
      priceTextEn: "",
      descriptionAr: "",
      descriptionEn: ""
    }
  });

  const title = useMemo(
    () => (mode === "create" ? "إضافة إضافة" : "تعديل إضافة"),
    [mode]
  );

  useEffect(() => {
    if (mode !== "edit" || !id) return;
    (async () => {
      setLoading(true);
      const res = await fetch(`/api/admin/addons/${id}`, { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as any;
      if (!res.ok || !data?.addon) {
        toast.error("تعذر تحميل الإضافة");
        setLoading(false);
        return;
      }
      form.reset(data.addon);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, id]);

  async function onSubmit(values: AddonInput) {
    const url = mode === "create" ? "/api/admin/addons" : `/api/admin/addons/${id}`;
    const method = mode === "create" ? "POST" : "PATCH";
    const res = await fetch(url, {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values)
    });
    if (!res.ok) {
      toast.error("تعذر حفظ الإضافة");
      return;
    }
    toast.success("تم الحفظ");
    router.push("/admin/addons");
    router.refresh();
  }

  return (
    <div>
      <div className="mb-6">
        <div className="text-2xl font-semibold">{title}</div>
        <div className="mt-2 text-sm text-muted-foreground">
          {mode === "create" ? "إضافة جديدة." : "تعديل بيانات الإضافة."}
        </div>
      </div>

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
                <Label>Title (English)</Label>
                <Input dir="ltr" {...form.register("titleEn")} />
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
                <Label>الوصف (عربي)</Label>
                <Textarea {...form.register("descriptionAr")} />
              </div>
              <div className="space-y-2">
                <Label>Description (English)</Label>
                <Textarea dir="ltr" {...form.register("descriptionEn")} />
              </div>
            </div>

            <Button className="w-full" type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "جارٍ الحفظ..." : "حفظ"}
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}

