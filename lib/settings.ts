import { prisma } from "@/lib/db";
import { BRAND } from "@/lib/brand";

export type ContactSetting = {
  phones: string[];
  locationAr: string;
  locationEn: string;
  instagram: string;
};

export type HeroSetting = {
  headlineAr: string;
  headlineEn: string;
  subheadAr: string;
  subheadEn: string;
};

export type StatsSetting = {
  projects: number;
  years: number;
  satisfaction: number;
};

export type ServiceItem = {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
};

export const DEFAULT_SETTINGS = {
  contact: {
    phones: [...BRAND.phones],
    locationAr: BRAND.locationAr,
    locationEn: BRAND.locationEn,
    instagram: BRAND.instagram
  } satisfies ContactSetting,
  hero: {
    headlineAr: BRAND.companyAr,
    headlineEn: BRAND.companyEn,
    subheadAr: BRAND.sloganAr,
    subheadEn: "Trust that builds. Projects that last."
  } satisfies HeroSetting,
  stats: {
    projects: 120,
    years: 10,
    satisfaction: 98
  } satisfies StatsSetting,
  services: [
    {
      titleAr: "مقاولات عامة",
      titleEn: "General Contracting",
      descriptionAr: "تنفيذ شامل للمشاريع وفق المواصفات وبإدارة دقيقة.",
      descriptionEn: "Full execution of projects with precise management."
    },
    {
      titleAr: "بناء وتشطيب",
      titleEn: "Build & Fit-out",
      descriptionAr: "تشطيبات راقية ومواد معتمدة وتسليم بجودة عالية.",
      descriptionEn: "Premium finishes with approved materials and high quality."
    },
    {
      titleAr: "ترميم وصيانة",
      titleEn: "Renovation & Maintenance",
      descriptionAr: "حلول ترميم مدروسة وصيانة دورية موثوقة.",
      descriptionEn: "Thoughtful renovation and reliable periodic maintenance."
    },
    {
      titleAr: "تصميم معماري/داخلي",
      titleEn: "Architecture & Interior",
      descriptionAr: "تصميم عملي فاخر يُترجم لواقع تنفيذي متقن.",
      descriptionEn: "Luxury-yet-practical design translated into execution."
    },
    {
      titleAr: "تنفيذ واجهات",
      titleEn: "Facade Execution",
      descriptionAr: "واجهات حديثة بخطوط نظيفة وتشطيبات متوازنة.",
      descriptionEn: "Modern facades with clean lines and balanced finishes."
    },
    {
      titleAr: "إدارة مشاريع",
      titleEn: "Project Management",
      descriptionAr: "جدولة ومتابعة وتقارير وتسليم ضمن الوقت.",
      descriptionEn: "Scheduling, tracking, reporting, and on-time delivery."
    }
  ] satisfies ServiceItem[]
} as const;

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const row = await prisma.siteSetting.findUnique({ where: { key } });
  if (!row) return fallback;
  try {
    return JSON.parse(row.value) as T;
  } catch {
    return fallback;
  }
}

export async function setSetting(key: string, value: unknown) {
  const data = { key, value: JSON.stringify(value) };
  await prisma.siteSetting.upsert({
    where: { key },
    create: data,
    update: { value: data.value }
  });
}

