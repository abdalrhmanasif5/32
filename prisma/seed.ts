import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

import { DEFAULT_SETTINGS } from "../lib/settings";

const prisma = new PrismaClient();

async function main() {
  const username = "admin";
  const plainPassword = "Admin@12345";
  const passwordHash = await bcrypt.hash(plainPassword, 12);

  await prisma.adminUser.upsert({
    where: { username },
    create: { username, passwordHash, role: "admin" },
    update: { passwordHash }
  });

  await prisma.siteSetting.upsert({
    where: { key: "contact" },
    create: { key: "contact", value: JSON.stringify(DEFAULT_SETTINGS.contact) },
    update: { value: JSON.stringify(DEFAULT_SETTINGS.contact) }
  });
  await prisma.siteSetting.upsert({
    where: { key: "hero" },
    create: { key: "hero", value: JSON.stringify(DEFAULT_SETTINGS.hero) },
    update: { value: JSON.stringify(DEFAULT_SETTINGS.hero) }
  });
  await prisma.siteSetting.upsert({
    where: { key: "stats" },
    create: { key: "stats", value: JSON.stringify(DEFAULT_SETTINGS.stats) },
    update: { value: JSON.stringify(DEFAULT_SETTINGS.stats) }
  });
  await prisma.siteSetting.upsert({
    where: { key: "services" },
    create: { key: "services", value: JSON.stringify(DEFAULT_SETTINGS.services) },
    update: { value: JSON.stringify(DEFAULT_SETTINGS.services) }
  });

  const works = [
    {
      titleAr: "تشطيب شقة سكنية فاخر",
      titleEn: "Luxury Apartment Fit-out",
      slug: "luxury-apartment-fitout",
      category: "تشطيب",
      location: "بغداد - السيدية",
      year: 2024,
      descriptionAr:
        "تنفيذ تشطيب فاخر بخامات معتمدة، توزيع إنارة، أرضيات، وأعمال نجارة بدقة عالية.",
      descriptionEn:
        "Premium fit-out with approved materials, lighting, flooring, and carpentry executed precisely.",
      coverImage: "/demo/work-1.svg",
      images: ["/demo/work-1.svg", "/demo/work-2.svg", "/demo/work-3.svg"]
    },
    {
      titleAr: "واجهة عصرية لمبنى تجاري",
      titleEn: "Modern Commercial Facade",
      slug: "modern-commercial-facade",
      category: "واجهات",
      location: "بغداد",
      year: 2023,
      descriptionAr:
        "تصميم وتنفيذ واجهة بخطوط نظيفة وتفاصيل متوازنة مع إضاءة خارجية محسوبة.",
      descriptionEn:
        "Designed and executed a clean-lined facade with balanced details and calibrated exterior lighting.",
      coverImage: "/demo/work-2.svg",
      images: ["/demo/work-2.svg", "/demo/work-4.svg"]
    },
    {
      titleAr: "بناء هيكل خرساني",
      titleEn: "Concrete Structure Build",
      slug: "concrete-structure-build",
      category: "بناء",
      location: "بغداد - الكرخ",
      year: 2022,
      descriptionAr:
        "تنفيذ هيكل وفق المخططات، التزام بالسلامة، وضبط الجودة في مراحل الصب والمعالجة.",
      descriptionEn:
        "Structure executed per plans with safety compliance and quality control during casting and curing.",
      coverImage: "/demo/work-3.svg",
      images: ["/demo/work-3.svg", "/demo/work-5.svg"]
    },
    {
      titleAr: "ترميم وصيانة مبنى سكني",
      titleEn: "Residential Renovation & Maintenance",
      slug: "residential-renovation-maintenance",
      category: "ترميم",
      location: "بغداد",
      year: 2024,
      descriptionAr:
        "إصلاحات إنشائية ومعالجات رطوبة، إعادة طلاء وتشطيب مع خطة صيانة واضحة.",
      descriptionEn:
        "Structural fixes, humidity treatments, repainting and finishes with a clear maintenance plan.",
      coverImage: "/demo/work-4.svg",
      images: ["/demo/work-4.svg", "/demo/work-6.svg"]
    },
    {
      titleAr: "تصميم داخلي لمكتب إداري",
      titleEn: "Office Interior Design",
      slug: "office-interior-design",
      category: "تصميم",
      location: "بغداد",
      year: 2023,
      descriptionAr:
        "تصميم داخلي رسمي بلمسة فاخرة، توزيع فراغات، خامات، وإنارة مريحة للإنتاجية.",
      descriptionEn:
        "Formal premium interior design with space planning, materials, and productivity-focused lighting.",
      coverImage: "/demo/work-5.svg",
      images: ["/demo/work-5.svg", "/demo/work-1.svg"]
    },
    {
      titleAr: "تشطيب واجهات وفناء لفيلا",
      titleEn: "Villa Facade & Yard Finishing",
      slug: "villa-facade-yard-finishing",
      category: "واجهات",
      location: "بغداد - المنصور",
      year: 2022,
      descriptionAr:
        "تنسيق واجهات وفناء بمواد متناسقة مع خطوط حديثة وإضاءة خارجية راقية.",
      descriptionEn:
        "Coordinated facade and yard finishing with modern lines and premium exterior lighting.",
      coverImage: "/demo/work-6.svg",
      images: ["/demo/work-6.svg", "/demo/work-2.svg"]
    }
  ] as const;

  for (const w of works) {
    const work = await prisma.work.upsert({
      where: { slug: w.slug },
      create: {
        titleAr: w.titleAr,
        titleEn: w.titleEn,
        slug: w.slug,
        category: w.category,
        location: w.location,
        year: w.year,
        descriptionAr: w.descriptionAr,
        descriptionEn: w.descriptionEn,
        coverImage: w.coverImage
      },
      update: {
        titleAr: w.titleAr,
        titleEn: w.titleEn,
        category: w.category,
        location: w.location,
        year: w.year,
        descriptionAr: w.descriptionAr,
        descriptionEn: w.descriptionEn,
        coverImage: w.coverImage
      }
    });

    await prisma.workImage.deleteMany({ where: { workId: work.id } });
    await prisma.workImage.createMany({
      data: w.images.map((imagePath, idx) => ({
        workId: work.id,
        imagePath,
        order: idx,
        captionAr: "تفاصيل تنفيذ وتوثيق مراحل العمل.",
        captionEn: "Execution details and progress documentation.",
        durationTextAr: "٣ أسابيع",
        durationTextEn: "3 weeks",
        takenAt: new Date(`${w.year}-06-01T00:00:00.000Z`)
      }))
    });
  }

  await prisma.package.deleteMany();
  await prisma.package.createMany({
    data: [
      {
        nameAr: "باقة أساسية",
        nameEn: "Basic",
        priceTextAr: "حسب مساحة المشروع",
        priceTextEn: "Based on project size",
        featuresAr: ["استشارة أولية", "خطة تنفيذ", "تسعير واضح", "متابعة أساسية"],
        featuresEn: ["Initial consultation", "Execution plan", "Clear pricing", "Basic follow-up"],
        isPopular: false
      },
      {
        nameAr: "باقة متقدمة",
        nameEn: "Pro",
        priceTextAr: "حسب المواصفات",
        priceTextEn: "Based on specifications",
        featuresAr: ["إدارة جدول", "مراقبة جودة", "تقارير دورية", "إشراف ميداني"],
        featuresEn: ["Schedule management", "Quality control", "Periodic reports", "On-site supervision"],
        isPopular: true
      },
      {
        nameAr: "باقة VIP",
        nameEn: "VIP",
        priceTextAr: "حلول خاصة للمشاريع الكبيرة",
        priceTextEn: "Custom for large projects",
        featuresAr: ["مدير مشروع مخصص", "تنسيق موردين", "خامات معتمدة", "تسليم مُسرّع"],
        featuresEn: ["Dedicated PM", "Vendor coordination", "Approved materials", "Accelerated delivery"],
        isPopular: false
      }
    ]
  });

  await prisma.addon.deleteMany();
  await prisma.addon.createMany({
    data: [
      {
        titleAr: "رفع قياسات وزيارة موقع",
        titleEn: "Site Visit & Measurements",
        priceTextAr: "حسب الموقع",
        priceTextEn: "Depends on location",
        descriptionAr: "زيارة موقع ورفع قياسات وتقرير مبدئي.",
        descriptionEn: "Site visit, measurements, and initial report."
      },
      {
        titleAr: "تصميم ثلاثي الأبعاد",
        titleEn: "3D Design",
        priceTextAr: "حسب المساحة",
        priceTextEn: "Based on area",
        descriptionAr: "تصاميم ثلاثية الأبعاد واقعية قبل التنفيذ.",
        descriptionEn: "Realistic 3D visuals prior to execution."
      },
      {
        titleAr: "إدارة مشتريات",
        titleEn: "Procurement Management",
        priceTextAr: "حسب الخطة",
        priceTextEn: "Based on plan",
        descriptionAr: "توفير وإدارة المواد من مصادر موثوقة.",
        descriptionEn: "Sourcing and managing materials from trusted suppliers."
      },
      {
        titleAr: "تسليم سريع",
        titleEn: "Fast-track Delivery",
        priceTextAr: "حسب الجدول",
        priceTextEn: "Based on timeline",
        descriptionAr: "خطة تسريع مدروسة دون الإخلال بالجودة.",
        descriptionEn: "A carefully planned acceleration without sacrificing quality."
      },
      {
        titleAr: "توثيق صور وفيديو",
        titleEn: "Photo & Video Documentation",
        priceTextAr: "حسب التغطية",
        priceTextEn: "Based on coverage",
        descriptionAr: "توثيق مراحل المشروع بشكل احترافي.",
        descriptionEn: "Professional documentation of project phases."
      },
      {
        titleAr: "ضمان وصيانة",
        titleEn: "Warranty & Maintenance",
        priceTextAr: "حسب الاتفاق",
        priceTextEn: "By agreement",
        descriptionAr: "ضمان وصيانة دورية وفق اتفاق واضح.",
        descriptionEn: "Warranty and periodic maintenance under a clear agreement."
      }
    ]
  });

  await prisma.message.deleteMany();
  await prisma.message.createMany({
    data: [
      {
        name: "أحمد",
        phone: "07730000000",
        email: "ahmad@example.com",
        subject: "استفسار عن تشطيب شقة",
        message: "أرغب بمعرفة التفاصيل والتكلفة التقريبية. شكراً.",
        isRead: false
      },
      {
        name: "سارة",
        phone: "07830000000",
        email: null,
        subject: "تنفيذ واجهة",
        message: "هل لديكم إمكانية تنفيذ واجهة حديثة لمبنى تجاري؟",
        isRead: true
      }
    ]
  });

  // eslint-disable-next-line no-console
  console.warn(
    "\n⚠️ Seeded admin credentials:\n  username: admin\n  password: Admin@12345\n  PLEASE change it after first login.\n"
  );
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

