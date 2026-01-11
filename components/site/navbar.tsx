import Link from "next/link";
import Image from "next/image";

import { BRAND } from "@/lib/brand";
import { getLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "@/components/site/language-toggle";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/site/mobile-nav";
import { NavLinks } from "@/components/site/nav-links";

export function Navbar({ className }: { className?: string }) {
  const lang = getLang();

  return (
    <header
      className={cn(
        "sticky top-0 z-40",
        className
      )}
    >
      <div className="header-shell">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#5B2EFF] via-[#7B4EFF] to-[#3A1BB5] shadow-[0_18px_70px_rgba(91,46,255,0.25)] transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="/brand/logo.svg"
                  alt={BRAND.companyEn}
                  fill
                  className="p-2"
                  priority
                />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">{BRAND.companyAr}</div>
                <div className="text-xs text-muted-foreground">{BRAND.companyEn}</div>
              </div>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="nav-pill">
              <NavLinks />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <MobileNav />
            <LanguageToggle current={lang} />
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/contact">{t("cta_contact", lang)}</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

