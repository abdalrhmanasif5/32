"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";

import { settingsSchema, type SettingsInput } from "@/lib/validators/settings";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/site/skeletons";

export function SettingsForm() {
  const [loading, setLoading] = useState(true);
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [pwLoading, setPwLoading] = useState(false);

  const form = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      contact: { phones: [""], locationAr: "", locationEn: "", instagram: "" },
      hero: { headlineAr: "", headlineEn: "", subheadAr: "", subheadEn: "" },
      stats: { projects: 0, years: 0, satisfaction: 0 },
      services: []
    }
  });

  const services = useFieldArray({ control: form.control, name: "services" });
  // React Hook Form doesn't support useFieldArray for primitive arrays (string[]).
  // We'll manage phones as a normal string[] with setValue.
  const phonesWatch = form.watch("contact.phones");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/settings", { cache: "no-store" });
    const data = (await res.json().catch(() => null)) as any;
    if (!res.ok) {
      toast.error("تعذر تحميل الإعدادات");
      setLoading(false);
      return;
    }
    form.reset(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(values: SettingsInput) {
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values)
    });
    if (!res.ok) {
      toast.error("تعذر حفظ الإعدادات");
      return;
    }
    toast.success("تم حفظ الإعدادات");
  }

  return (
    <div>
      <div className="mb-6">
        <div className="text-2xl font-semibold">الإعدادات</div>
        <div className="mt-2 text-sm text-muted-foreground">
          تعديل بيانات التواصل، نصوص الهيرو، الإحصائيات، وقائمة الخدمات.
        </div>
      </div>

      <Card className="glass p-6">
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : (
          <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
            <section className="space-y-4">
              <div className="text-sm font-semibold">بيانات التواصل</div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>الموقع (عربي)</Label>
                  <Input {...form.register("contact.locationAr")} />
                </div>
                <div className="space-y-2">
                  <Label>Location (English)</Label>
                  <Input dir="ltr" {...form.register("contact.locationEn")} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Instagram</Label>
                <Input dir="ltr" {...form.register("contact.instagram")} />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>أرقام الهاتف</Label>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const current = form.getValues("contact.phones") ?? [];
                      form.setValue("contact.phones", [...current, ""], { shouldDirty: true });
                    }}
                  >
                    <Plus className="h-4 w-4" />
                    إضافة رقم
                  </Button>
                </div>
                <div className="space-y-2">
                  {(phonesWatch ?? [""]).map((_, idx) => (
                    <div key={idx} className="flex gap-2">
                      <Input {...form.register(`contact.phones.${idx}` as const)} />
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={() => {
                          const current = form.getValues("contact.phones") ?? [];
                          const next = current.filter((_, i) => i !== idx);
                          form.setValue("contact.phones", next.length ? next : [""], { shouldDirty: true });
                        }}
                        aria-label="remove phone"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <div className="text-sm font-semibold">Hero</div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Headline (عربي)</Label>
                  <Input {...form.register("hero.headlineAr")} />
                </div>
                <div className="space-y-2">
                  <Label>Headline (English)</Label>
                  <Input dir="ltr" {...form.register("hero.headlineEn")} />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Subhead (عربي)</Label>
                  <Textarea {...form.register("hero.subheadAr")} />
                </div>
                <div className="space-y-2">
                  <Label>Subhead (English)</Label>
                  <Textarea dir="ltr" {...form.register("hero.subheadEn")} />
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <div className="text-sm font-semibold">الإحصائيات</div>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>مشاريع منجزة</Label>
                  <Input type="number" {...form.register("stats.projects", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>سنوات خبرة</Label>
                  <Input type="number" {...form.register("stats.years", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>رضا العملاء (%)</Label>
                  <Input type="number" {...form.register("stats.satisfaction", { valueAsNumber: true })} />
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">الخدمات</div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    services.append({
                      titleAr: "",
                      titleEn: "",
                      descriptionAr: "",
                      descriptionEn: ""
                    })
                  }
                >
                  <Plus className="h-4 w-4" />
                  إضافة خدمة
                </Button>
              </div>
              <div className="space-y-4">
                {services.fields.map((f, idx) => (
                  <Card key={f.id} className="glass p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="text-sm font-semibold">خدمة #{idx + 1}</div>
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={() => services.remove(idx)}
                      >
                        <Trash2 className="h-4 w-4" />
                        حذف
                      </Button>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>العنوان (عربي)</Label>
                        <Input {...form.register(`services.${idx}.titleAr` as const)} />
                      </div>
                      <div className="space-y-2">
                        <Label>Title (English)</Label>
                        <Input dir="ltr" {...form.register(`services.${idx}.titleEn` as const)} />
                      </div>
                    </div>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>الوصف (عربي)</Label>
                        <Textarea {...form.register(`services.${idx}.descriptionAr` as const)} />
                      </div>
                      <div className="space-y-2">
                        <Label>Description (English)</Label>
                        <Textarea dir="ltr" {...form.register(`services.${idx}.descriptionEn` as const)} />
                      </div>
                    </div>
                  </Card>
                ))}
                {services.fields.length === 0 ? (
                  <div className="text-sm text-muted-foreground">
                    لا توجد خدمات — أضف خدمة واحدة على الأقل.
                  </div>
                ) : null}
              </div>
            </section>

            <section className="space-y-4">
              <div className="text-sm font-semibold">تغيير كلمة مرور الإدارة</div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>كلمة المرور الحالية</Label>
                  <Input
                    type="password"
                    value={pw.currentPassword}
                    onChange={(e) => setPw((p) => ({ ...p, currentPassword: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>كلمة المرور الجديدة</Label>
                  <Input
                    type="password"
                    value={pw.newPassword}
                    onChange={(e) => setPw((p) => ({ ...p, newPassword: e.target.value }))}
                  />
                  <div className="text-xs text-muted-foreground">
                    يجب أن تحتوي على أحرف كبيرة/صغيرة + رقم + رمز.
                  </div>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                disabled={pwLoading}
                onClick={async () => {
                  setPwLoading(true);
                  try {
                    const res = await fetch("/api/admin/account/password", {
                      method: "POST",
                      headers: { "content-type": "application/json" },
                      body: JSON.stringify(pw)
                    });
                    const data = (await res.json().catch(() => null)) as any;
                    if (!res.ok) {
                      toast.error(data?.error || "تعذر تغيير كلمة المرور");
                      return;
                    }
                    toast.success("تم تغيير كلمة المرور");
                    setPw({ currentPassword: "", newPassword: "" });
                  } finally {
                    setPwLoading(false);
                  }
                }}
              >
                {pwLoading ? "جارٍ الحفظ..." : "تغيير كلمة المرور"}
              </Button>
            </section>

            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "جارٍ الحفظ..." : "حفظ الإعدادات"}
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}

