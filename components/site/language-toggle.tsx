"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export function LanguageToggle({ current }: { current: "ar" | "en" }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const next = current === "ar" ? "en" : "ar";

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          await fetch("/api/lang", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ lang: next })
          });
          router.refresh();
        });
      }}
      aria-label="Toggle language"
    >
      {current === "ar" ? "EN" : "عربي"}
    </Button>
  );
}

