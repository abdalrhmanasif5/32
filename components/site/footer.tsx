import Link from "next/link";

import { BRAND } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-background/55 backdrop-blur">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold">{BRAND.companyAr}</div>
            <div className="mt-2 text-sm text-muted-foreground">
              {BRAND.sloganAr}
            </div>
            <div className="mt-4 text-sm">
              <div className="text-muted-foreground">الموقع</div>
              <div className="mt-1">{BRAND.locationAr}</div>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold">روابط سريعة</div>
            <div className="mt-3 grid gap-2 text-muted-foreground">
              <Link href="/services" className="hover:text-white">
                الخدمات
              </Link>
              <Link href="/works" className="hover:text-white">
                الأعمال
              </Link>
              <Link href="/packages" className="hover:text-white">
                الباقات
              </Link>
              <Link href="/contact" className="hover:text-white">
                تواصل
              </Link>
              <Link href="/about" className="hover:text-white">
                من نحن
              </Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold">تواصل</div>
            <div className="mt-3 space-y-2 text-muted-foreground">
              <div>
                <span className="text-white">هاتف:</span>{" "}
                <a className="hover:text-white" href={`tel:${BRAND.phones[0]}`}>
                  {BRAND.phones[0]}
                </a>{" "}
                /{" "}
                <a className="hover:text-white" href={`tel:${BRAND.phones[1]}`}>
                  {BRAND.phones[1]}
                </a>
              </div>
              <div>
                <span className="text-white">إنستغرام:</span>{" "}
                <a
                  className="hover:text-white"
                  href={`https://instagram.com/${BRAND.instagram}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  @{BRAND.instagram}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-muted-foreground md:flex-row">
          <div>
            © {new Date().getFullYear()} {BRAND.companyEn}. All rights reserved.
          </div>
          <div>Built with premium performance + security-first architecture.</div>
        </div>
      </div>
    </footer>
  );
}

