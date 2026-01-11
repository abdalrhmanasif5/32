"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";

const items = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "الخدمات" },
  { href: "/works", label: "الأعمال" },
  { href: "/packages", label: "الباقات" },
  { href: "/contact", label: "تواصل" },
  { href: "/about", label: "من نحن" }
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="md:hidden"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-4 w-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md p-0">
          <div className="p-5">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                <div className="text-sm font-semibold">{BRAND.companyAr}</div>
                <DialogClose asChild>
                  <Button variant="outline" size="icon" aria-label="Close menu">
                    <X className="h-4 w-4" />
                  </Button>
                </DialogClose>
              </DialogTitle>
            </DialogHeader>
            <div className="mt-1 text-xs text-muted-foreground">{BRAND.sloganAr}</div>
          </div>

          <Separator />

          <div className="p-3">
            <nav className="grid gap-1">
              {items.map((it) => {
                const active = it.href === "/" ? pathname === "/" : pathname.startsWith(it.href);
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-3 text-sm text-muted-foreground hover:bg-white/5 hover:text-white",
                      active && "bg-white/10 text-white"
                    )}
                  >
                    {it.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 grid gap-2">
              <Button asChild className="w-full">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  تواصل الآن
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/works" onClick={() => setOpen(false)}>
                  شاهد أعمالنا
                </Link>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

