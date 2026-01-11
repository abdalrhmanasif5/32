"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { messageSchema, type MessageInput } from "@/lib/validators/message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

export function ContactForm({
  initialSubject
}: {
  initialSubject?: string;
}) {
  const defaultValues = useMemo<MessageInput>(
    () => ({
      name: "",
      phone: "",
      email: "",
      subject: initialSubject || "",
      message: ""
    }),
    [initialSubject]
  );

  const form = useForm<MessageInput>({
    resolver: zodResolver(messageSchema),
    defaultValues
  });

  async function onSubmit(values: MessageInput) {
    const res = await fetch("/api/public/messages", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values)
    });
    if (!res.ok) {
      toast.error("تعذر إرسال الرسالة. تحقق من البيانات.");
      return;
    }
    toast.success("تم إرسال رسالتك بنجاح");
    form.reset(defaultValues);
  }

  return (
    <Card className="glass p-6">
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">الاسم</Label>
            <Input id="name" {...form.register("name")} />
            {form.formState.errors.name?.message ? (
              <div className="text-xs text-red-400">
                {form.formState.errors.name.message}
              </div>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">الهاتف (مطلوب)</Label>
            <Input id="phone" {...form.register("phone")} />
            {form.formState.errors.phone?.message ? (
              <div className="text-xs text-red-400">
                {form.formState.errors.phone.message}
              </div>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">البريد (اختياري)</Label>
          <Input id="email" type="email" {...form.register("email")} />
          {form.formState.errors.email?.message ? (
            <div className="text-xs text-red-400">
              {form.formState.errors.email.message as string}
            </div>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">الموضوع</Label>
          <Input id="subject" {...form.register("subject")} />
          {form.formState.errors.subject?.message ? (
            <div className="text-xs text-red-400">
              {form.formState.errors.subject.message}
            </div>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">الرسالة</Label>
          <Textarea id="message" {...form.register("message")} />
          {form.formState.errors.message?.message ? (
            <div className="text-xs text-red-400">
              {form.formState.errors.message.message}
            </div>
          ) : null}
        </div>

        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "جارٍ الإرسال..." : "إرسال"}
        </Button>
      </form>
    </Card>
  );
}

