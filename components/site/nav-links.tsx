"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "الخدمات" },
  { href: "/works", label: "الأعمال" },
  { href: "/packages", label: "الباقات" },
  { href: "/contact", label: "تواصل" },
  { href: "/about", label: "من نحن" }
] as const;

export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <div className={cn("relative flex items-center gap-1", className)}>
      {items.map((it) => {
        const active = it.href === "/" ? pathname === "/" : pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={cn(
              "relative rounded-full px-3 py-2 text-sm transition-colors",
              active ? "text-white" : "text-muted-foreground hover:text-white"
            )}
          >
            {active ? (
              <motion.span
                className="relative z-10 nav-active-text"
                initial={{ y: 1, opacity: 0.92 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                {it.label}
              </motion.span>
            ) : (
              <span className="relative z-10">{it.label}</span>
            )}
            {active ? (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 rounded-full bg-white/8 ring-1 ring-white/10"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
              />
            ) : null}
          </Link>
        );
      })}
    </div>
  );
}

