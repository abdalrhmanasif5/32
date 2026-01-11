"use client";

import { useEffect, useMemo, useState } from "react";

import type { WorkCardData } from "@/components/site/work-card";
import { WorkCard } from "@/components/site/work-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/site/skeletons";

const CATEGORIES = ["الكل", "تشطيب", "واجهات", "بناء", "ترميم", "تصميم"] as const;

export function WorksBrowser() {
  const [loading, setLoading] = useState(true);
  const [works, setWorks] = useState<WorkCardData[]>([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("الكل");

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const res = await fetch("/api/public/works", { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as
        | { works: WorkCardData[] }
        | null;
      if (!alive) return;
      setWorks(data?.works ?? []);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const qq = q.trim();
    return works.filter((w) => {
      const okCat = cat === "الكل" ? true : w.category === cat;
      const okQ = qq
        ? `${w.titleAr} ${w.location} ${w.year} ${w.category}`
            .toLowerCase()
            .includes(qq.toLowerCase())
        : true;
      return okCat && okQ;
    });
  }, [works, q, cat]);

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Button
              key={c}
              size="sm"
              variant={cat === c ? "default" : "outline"}
              onClick={() => setCat(c)}
            >
              {c}
            </Button>
          ))}
        </div>
        <div className="w-full md:max-w-sm">
          <Input
            placeholder="بحث بالعنوان أو الموقع..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="glass overflow-hidden rounded-xl border border-white/10"
              >
                <Skeleton className="aspect-[16/10] w-full" />
                <div className="p-4">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="mt-3 h-3 w-1/2" />
                </div>
              </div>
            ))
          : filtered.map((w) => <WorkCard key={w.slug} work={w} />)}
      </div>

      {!loading && filtered.length === 0 ? (
        <div className="mt-8 text-sm text-muted-foreground">
          لا توجد نتائج مطابقة.
        </div>
      ) : null}
    </div>
  );
}

