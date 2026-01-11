"use client";

import { signOut, useSession } from "next-auth/react";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";

export function AdminTopbar() {
  const { data } = useSession();
  const username = data?.user?.name ?? "admin";

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-background/65 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="text-sm text-muted-foreground">
          مرحباً، <span className="text-white">{username}</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
        >
          <LogOut className="h-4 w-4" />
          تسجيل خروج
        </Button>
      </div>
    </header>
  );
}

