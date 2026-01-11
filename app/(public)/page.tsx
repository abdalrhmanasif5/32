import Link from "next/link";
import Image from "next/image";

import { BRAND } from "@/lib/brand";
import { getLang, t } from "@/lib/i18n";
import { prisma } from "@/lib/db";
import { DEFAULT_SETTINGS, getSetting, type ServiceItem, type StatsSetting } from "@/lib/settings";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/site/section-title";
import { WorkCard } from "@/components/site/work-card";
import { PackageCard } from "@/components/site/package-card";
import { Reveal } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { Parallax } from "@/components/motion/parallax";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const lang = getLang();
  const [services, stats, works, packages] = await Promise.all([
    getSetting<ServiceItem[]>("services", DEFAULT_SETTINGS.services as unknown as ServiceItem[]),
    getSetting<StatsSetting>("stats", DEFAULT_SETTINGS.stats),
    prisma.work.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      select: { slug: true, titleAr: true, location: true, year: true, category: true, coverImage: true }
    }),
    prisma.package.findMany({ orderBy: { isPopular: "desc" } })
  ]);

  return (
    <div>
      <section className="relative overflow-hidden section-divider">
        {/* Hero overlay (lets the global live blueprint background show through) */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/35 to-black/65" />
          <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_70%_15%,rgba(123,78,255,0.10),transparent_60%)]" />
        </div>
        <div className="container relative py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-[#7B4EFF]" />
                {BRAND.locationAr}
              </div>
              <h1 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
                <span className="title-gradient text-balance">{BRAND.companyAr}</span>
              </h1>
              <p className="lead mt-4 text-lg text-muted-foreground">
                {BRAND.sloganAr}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/contact">{t("cta_contact", lang)}</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/works">{t("cta_view_works", lang)}</Link>
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
                {["جودة", "التزام", "خبرة", "تسليم بالوقت"].map((x) => (
                  <div
                    key={x}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-muted-foreground hover-glow"
                  >
                    <div className="text-white">{x}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <Parallax amount={18}>
                <Card className="glass hover-glow relative overflow-hidden rounded-2xl p-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#5B2EFF]/12 via-transparent to-[#7B4EFF]/10" />
                  <div className="relative">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#5B2EFF] via-[#7B4EFF] to-[#3A1BB5] shadow-glow">
                      <Image
                        src="/brand/logo.svg"
                        alt={BRAND.companyEn}
                        width={56}
                        height={56}
                        priority
                      />
                    </div>
                    <div className="mt-6 text-center">
                      <div className="text-sm text-muted-foreground">
                        {BRAND.companyEn}
                      </div>
                      <div className="mt-2 text-xl font-semibold">
                        {BRAND.companyAr}
                      </div>
                      <div className="mt-3 text-sm text-muted-foreground">
                        حلول مقاولات عامة وتشطيب وواجهات وإدارة مشاريع — بمعايير
                        رسمية وتجربة عميل راقية.
                      </div>
                    </div>
                  </div>
                </Card>
              </Parallax>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-14 section-divider">
        <SectionTitle
          eyebrow="خدمات"
          title="خدماتنا"
          subtitle="خدمات متكاملة للمقاولات والعقار — مصممة لتسليم رسمي بجودة عالية."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s, idx) => (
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
        <div className="mt-6">
          <Button asChild variant="outline">
            <Link href="/services">عرض كل الخدمات</Link>
          </Button>
        </div>
      </section>

      <section className="container py-14 section-divider">
        <SectionTitle
          eyebrow="Portfolio"
          title="أعمال مختارة"
          subtitle="نماذج من مشاريعنا الأخيرة — واجهات وتشطيب وبناء وترميم."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((w, idx) => (
            <Reveal key={w.slug} delay={idx * 0.04}>
              <WorkCard work={w} />
            </Reveal>
          ))}
        </div>
        <div className="mt-6">
          <Button asChild variant="outline">
            <Link href="/works">شاهد المزيد</Link>
          </Button>
        </div>
      </section>

      <section className="container py-14 section-divider">
        <SectionTitle eyebrow="Pricing" title="الباقات" subtitle="ثلاث باقات رئيسية مع إضافات اختيارية." />
        <div className="grid gap-4 lg:grid-cols-3">
          {packages.slice(0, 3).map((p) => (
            <Reveal key={p.id}>
              <PackageCard
                pkg={{
                  nameAr: p.nameAr,
                  priceTextAr: p.priceTextAr,
                  featuresAr: (p.featuresAr as unknown as string[]) ?? [],
                  isPopular: p.isPopular
                }}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container py-14 section-divider">
        <SectionTitle
          eyebrow="Stats"
          title="أرقام تثبت الثقة"
          subtitle="إحصائيات قابلة للتعديل من لوحة الإدارة."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: "مشاريع منجزة", value: stats.projects },
            { label: "سنوات خبرة", value: stats.years },
            { label: "رضا العملاء", value: stats.satisfaction, suffix: "%" }
          ].map((s, idx) => (
            <Reveal key={s.label} delay={idx * 0.06}>
              <Card className="glass hover-glow p-6">
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="mt-2 text-4xl font-semibold">
                  <Counter value={s.value} suffix={(s as any).suffix ?? ""} />
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container py-14">
        <SectionTitle eyebrow="Testimonials" title="آراء العملاء" subtitle="نماذج تجريبية قابلة للتعديل لاحقاً." />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              n: "عميل — بغداد",
              t: "تنفيذ راقٍ والتزام عالي. التعامل كان رسمي وواضح من البداية للنهاية."
            },
            {
              n: "عميل — الكرخ",
              t: "مراقبة جودة ممتازة وتسليم بالوقت. ننصح بهم لمشاريع التشطيب."
            },
            {
              n: "عميل — المنصور",
              t: "تفاصيل دقيقة وشفافية بالتكلفة وخيارات المواد. تجربة ممتازة."
            }
          ].map((x, idx) => (
            <Reveal key={x.n} delay={idx * 0.06}>
              <Card className="glass hover-glow p-6">
                <div className="text-sm text-muted-foreground">{x.n}</div>
                <div className="mt-3 text-sm">{x.t}</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

