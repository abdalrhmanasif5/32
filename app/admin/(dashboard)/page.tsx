import { prisma } from "@/lib/db";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [works, messages, packages, addons] = await Promise.all([
    prisma.work.count(),
    prisma.message.count(),
    prisma.package.count(),
    prisma.addon.count()
  ]);

  const stats = [
    { label: "الأعمال", value: works },
    { label: "الرسائل", value: messages },
    { label: "الباقات", value: packages },
    { label: "الإضافات", value: addons }
  ];

  return (
    <div>
      <div className="mb-6">
        <div className="text-2xl font-semibold">نظرة عامة</div>
        <div className="mt-2 text-sm text-muted-foreground">
          ملخص سريع للمحتوى والإدارة.
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="glass hover-glow p-5">
            <div className="text-sm text-muted-foreground">{s.label}</div>
            <div className="mt-2 text-3xl font-semibold">{s.value}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

