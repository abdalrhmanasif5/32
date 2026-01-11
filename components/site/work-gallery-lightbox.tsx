"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type WorkGalleryItem = {
  imagePath: string;
  captionAr?: string | null;
  durationTextAr?: string | null;
  takenAt?: string | null; // ISO string
};

function formatDateAr(iso?: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("ar-IQ", { year: "numeric", month: "long", day: "numeric" });
}

export function WorkGalleryLightbox({ items }: { items: WorkGalleryItem[] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const current = items[index];
  const dateAr = useMemo(() => formatDateAr(current?.takenAt ?? null), [current?.takenAt]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowRight") setIndex((i) => (i - 1 + items.length) % items.length);
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  if (!items.length) return null;

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((img, idx) => (
          <button
            key={`${img.imagePath}-${idx}`}
            type="button"
            onClick={() => {
              setIndex(idx);
              setOpen(true);
            }}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/5 text-right hover-glow"
          >
            <Image
              src={img.imagePath}
              alt={img.captionAr ?? "image"}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-70" />
            <div className="absolute bottom-3 right-3 left-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="truncate text-sm text-white">
                  {img.captionAr || "عرض"}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/80">
                  {img.durationTextAr ? <span>{img.durationTextAr}</span> : null}
                  {img.takenAt ? <span>{formatDateAr(img.takenAt)}</span> : null}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden">
          <div className="relative bg-black">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={current.imagePath}
                alt={current.captionAr ?? "image"}
                fill
                priority
                className="object-contain"
                sizes="100vw"
              />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

            <div className="absolute inset-y-0 left-3 flex items-center">
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="bg-background/35 backdrop-blur"
                onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
                aria-label="prev"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </div>
            <div className="absolute inset-y-0 right-3 flex items-center">
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="bg-background/35 backdrop-blur"
                onClick={() => setIndex((i) => (i + 1) % items.length)}
                aria-label="next"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            <DialogClose asChild>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="absolute top-3 left-3 bg-background/35 backdrop-blur"
                aria-label="close"
              >
                <X className="h-5 w-5" />
              </Button>
            </DialogClose>

            <div className={cn("absolute bottom-0 right-0 left-0 p-5 text-right")}>
              <div className="text-base font-semibold text-white">
                {current.captionAr || "صورة"}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-white/80">
                {current.durationTextAr ? (
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    المدة: {current.durationTextAr}
                  </span>
                ) : null}
                {dateAr ? (
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    التاريخ: {dateAr}
                  </span>
                ) : null}
                <span className="text-xs text-white/60">
                  {index + 1}/{items.length}
                </span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

