"use client";

import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const schema = z.object({
  username: z.string().min(1, "أدخل اسم المستخدم"),
  password: z.string().min(1, "أدخل كلمة المرور")
});

type FormValues = z.infer<typeof schema>;

export default function AdminLoginPage() {
  const params = useSearchParams();
  const from = params.get("from") || "/admin";

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { username: "", password: "" }
  });

  async function onSubmit(values: FormValues) {
    const res = await signIn("credentials", {
      redirect: false,
      username: values.username,
      password: values.password,
      callbackUrl: from
    });

    if (!res?.ok) {
      toast.error("بيانات الدخول غير صحيحة");
      return;
    }

    toast.success("تم تسجيل الدخول");
    window.location.href = res.url ?? "/admin";
  }

  return (
    <div className="relative min-h-dvh">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#07060D]" />
        <div className="absolute inset-0 future-mesh" />
        <div className="absolute inset-0 future-grid" />
        <div className="noise-overlay" />
      </div>
      <div className="container flex min-h-dvh items-center justify-center py-16">
        <Card className="glass w-full max-w-md">
          <CardHeader>
            <CardTitle>تسجيل دخول الإدارة</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <div className="space-y-2">
                <Label htmlFor="username">اسم المستخدم</Label>
                <Input id="username" {...form.register("username")} />
                {form.formState.errors.username?.message ? (
                  <div className="text-xs text-red-400">
                    {form.formState.errors.username.message}
                  </div>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">كلمة المرور</Label>
                <Input
                  id="password"
                  type="password"
                  {...form.register("password")}
                />
                {form.formState.errors.password?.message ? (
                  <div className="text-xs text-red-400">
                    {form.formState.errors.password.message}
                  </div>
                ) : null}
              </div>
              <Button className="w-full" type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "جارٍ الدخول..." : "دخول"}
              </Button>
              <div className="text-xs text-muted-foreground">
                للحماية: لا يتم عرض سبب الفشل بالتفصيل. تأكد من البيانات.
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

