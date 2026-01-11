import { prisma } from "@/lib/db";
import { SectionTitle } from "@/components/site/section-title";
import { PackageCard } from "@/components/site/package-card";
import { AddonCard } from "@/components/site/addon-card";

export const dynamic = "force-dynamic";

export default async function PackagesPage() {
  const [packages, addons] = await Promise.all([
    prisma.package.findMany({ orderBy: { isPopular: "desc" } }),
    prisma.addon.findMany()
  ]);

  return (
    <div className="container py-12">
      <SectionTitle
        eyebrow="Plans"
        title="الباقات"
        subtitle="اختر باقة مناسبة لمشروعك — مع إضافات اختيارية لتخصيص الخدمة."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {packages.map((p) => (
          <PackageCard
            key={p.id}
            pkg={{
              nameAr: p.nameAr,
              priceTextAr: p.priceTextAr,
              featuresAr: (p.featuresAr as unknown as string[]) ?? [],
              isPopular: p.isPopular
            }}
          />
        ))}
      </div>

      <div className="mt-12">
        <SectionTitle
          eyebrow="Add-ons"
          title="إضافات"
          subtitle="خيارات إضافية تساعدك في رفع الجودة وتسريع التسليم."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {addons.map((a) => (
            <AddonCard
              key={a.id}
              addon={{
                titleAr: a.titleAr,
                priceTextAr: a.priceTextAr,
                descriptionAr: a.descriptionAr
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

