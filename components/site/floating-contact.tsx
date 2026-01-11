"use client";

import { Phone, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

export function FloatingContact({
  phonePrimary,
  phoneSecondary
}: {
  phonePrimary: string;
  phoneSecondary?: string;
}) {
  const wa = phonePrimary ? `https://wa.me/${phonePrimary.replace(/^0+/, "")}` : "#";
  const tel1 = phonePrimary ? `tel:${phonePrimary}` : "#";
  const tel2 = phoneSecondary ? `tel:${phoneSecondary}` : undefined;

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2">
      <Button
        asChild
        size="icon"
        className="h-12 w-12 rounded-2xl shadow-glow"
        aria-label="WhatsApp"
      >
        <a href={wa} target="_blank" rel="noreferrer">
          <MessageCircle className="h-5 w-5" />
        </a>
      </Button>
      <div className="flex flex-col gap-2">
        <Button
          asChild
          size="icon"
          variant="outline"
          className="h-12 w-12 rounded-2xl bg-background/70 backdrop-blur"
          aria-label="Call"
        >
          <a href={tel1}>
            <Phone className="h-5 w-5" />
          </a>
        </Button>
        {tel2 ? (
          <Button
            asChild
            size="icon"
            variant="outline"
            className="hidden h-12 w-12 rounded-2xl bg-background/60 backdrop-blur md:inline-flex"
            aria-label="Call second number"
          >
            <a href={tel2}>
              <Phone className="h-5 w-5" />
            </a>
          </Button>
        ) : null}
      </div>
    </div>
  );
}

