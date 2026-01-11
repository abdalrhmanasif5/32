import Link from "next/link";

import { getSetting, DEFAULT_SETTINGS, type ContactSetting } from "@/lib/settings";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/site/contact-form";

export const dynamic = "force-dynamic";

export default async function ContactPage({
  searchParams
}: {
  searchParams?: { plan?: string; addon?: string; work?: string };
}) {
  const contact = await getSetting<ContactSetting>("contact", DEFAULT_SETTINGS.contact);

  const subjectPrefill =
    searchParams?.plan
      ? `طلب عرض سعر - ${searchParams.plan}`
      : searchParams?.addon
        ? `طلب إضافة - ${searchParams.addon}`
        : searchParams?.work
          ? `اطلب مثل هذا المشروع - ${searchParams.work}`
          : "";

  const waPhone = contact.phones?.[0] || "";
  const waLink = waPhone ? `https://wa.me/${waPhone}` : "#";

  return (
    <div className="container py-12">
      <div className="mb-8">
        <div className="text-balance text-3xl font-semibold md:text-4xl">
          <span className="title-underline title-gradient">تواصل معنا</span>
        </div>
        <div className="lead mt-3 text-sm text-muted-foreground md:text-base">
          أخبرنا بتفاصيل مشروعك وسنرد بأقرب وقت.
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <Card className="glass p-6">
            <div className="text-sm font-semibold">الهاتف</div>
            <div className="mt-2 text-sm text-muted-foreground">
              {contact.phones.join(" / ")}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {contact.phones.map((p) => (
                <Button key={p} asChild variant="outline" size="sm">
                  <a href={`tel:${p}`}>اتصال {p}</a>
                </Button>
              ))}
            </div>
          </Card>

          <Card className="glass p-6">
            <div className="text-sm font-semibold">واتساب</div>
            <div className="mt-2 text-sm text-muted-foreground">
              مراسلتنا مباشرة على واتساب.
            </div>
            <div className="mt-4">
              <Button asChild size="sm">
                <a href={waLink} target="_blank" rel="noreferrer">
                  فتح واتساب
                </a>
              </Button>
            </div>
          </Card>

          <Card className="glass p-6">
            <div className="text-sm font-semibold">الموقع</div>
            <div className="mt-2 text-sm text-muted-foreground">
              {contact.locationAr}
            </div>
            <div className="mt-4 text-xs text-muted-foreground">
              خريطة (بدون مفتاح API):
            </div>
            <div className="mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Map Placeholder
              </div>
            </div>
          </Card>

          <Card className="glass p-6">
            <div className="text-sm font-semibold">إنستغرام</div>
            <div className="mt-2 text-sm text-muted-foreground">
              @{contact.instagram}
            </div>
            <div className="mt-4">
              <Button asChild variant="outline" size="sm">
                <a
                  href={`https://instagram.com/${contact.instagram}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  زيارة الحساب
                </a>
              </Button>
            </div>
          </Card>

          <div className="text-xs text-muted-foreground">
            هل تريد رؤية أعمالنا؟{" "}
            <Link href="/works" className="text-white underline underline-offset-4">
              انتقل للأعمال
            </Link>
          </div>
        </div>

        <div className="lg:col-span-3">
          <ContactForm initialSubject={subjectPrefill} />
        </div>
      </div>
    </div>
  );
}

