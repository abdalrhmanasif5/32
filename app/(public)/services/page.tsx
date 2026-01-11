import { getSetting, DEFAULT_SETTINGS, type ServiceItem } from "@/lib/settings";
import { SectionTitle } from "@/components/site/section-title";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const services = await getSetting<ServiceItem[]>(
    "services",
    DEFAULT_SETTINGS.services as unknown as ServiceItem[]
  );

  return (
    <div className="container py-12">
      <SectionTitle
        eyebrow="Services"
        title="الخدمات"
        subtitle="مجموعة خدمات احترافية تلائم مشاريع المقاولات والعقار — قابلة للتعديل من لوحة الإدارة."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, idx) => (
          <Reveal key={s.titleAr} delay={idx * 0.04}>
            <Card className="glass hover-glow p-6">
              <div className="text-sm font-semibold">{s.titleAr}</div>
              <div className="mt-2 text-sm text-muted-foreground">
                {s.descriptionAr}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

