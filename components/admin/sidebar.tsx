"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Package,
  Puzzle,
  Mail,
  Settings
} from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/admin/works", label: "الأعمال", icon: Briefcase },
  { href: "/admin/packages", label: "الباقات", icon: Package },
  { href: "/admin/addons", label: "الإضافات", icon: Puzzle },
  { href: "/admin/messages", label: "الرسائل", icon: Mail },
  { href: "/admin/settings", label: "الإعدادات", icon: Settings }
] as const;

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 border-l border-white/10 bg-background/40 backdrop-blur md:block">
      <div className="p-4">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-semibold">لوحة الإدارة</div>
          <div className="mt-1 text-xs text-muted-foreground">
            إدارة الموقع والمحتوى بشكل آمن.
          </div>
        </div>

        <nav className="mt-4 space-y-1">
          {items.map((it) => {
            const active =
              it.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(it.href);
            const Icon = it.icon;
            return (
              <Link
                key={it.href}
                href={it.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-white",
                  active && "bg-white/10 text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                {it.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

