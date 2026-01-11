import { cookies } from "next/headers";
import type { Lang } from "@/lib/brand";

const COOKIE = "lang";

export function getLang(): Lang {
  const v = cookies().get(COOKIE)?.value;
  return v === "en" ? "en" : "ar";
}

export function getDir(lang: Lang) {
  return lang === "ar" ? "rtl" : "ltr";
}

type Dict = Record<string, { ar: string; en: string }>;

export const dict: Dict = {
  nav_home: { ar: "الرئيسية", en: "Home" },
  nav_services: { ar: "الخدمات", en: "Services" },
  nav_works: { ar: "الأعمال", en: "Works" },
  nav_packages: { ar: "الباقات", en: "Packages" },
  nav_contact: { ar: "تواصل", en: "Contact" },
  nav_about: { ar: "من نحن", en: "About" },
  cta_contact: { ar: "تواصل الآن", en: "Contact now" },
  cta_view_works: { ar: "شاهد أعمالنا", en: "View works" }
};

export function t(key: keyof typeof dict, lang: Lang) {
  return dict[key][lang];
}

