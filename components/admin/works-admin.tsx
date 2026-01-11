"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, Plus } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/admin/data-table";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { Skeleton } from "@/components/site/skeletons";

type WorkRow = {
  id: string;
  titleAr: string;
  slug: string;
  category: string;
  location: string;
  year: number;
  createdAt: string;
};

export function WorksAdmin() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<WorkRow[]>([]);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/works", { cache: "no-store" });
    const data = (await res.json().catch(() => null)) as { works?: any[] } | null;
    setRows(
      (data?.works ?? []).map((w) => ({
        id: w.id,
        titleAr: w.titleAr,
        slug: w.slug,
        category: w.category,
        location: w.location,
        year: w.year,
        createdAt: w.createdAt
      }))
    );
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function remove(id: string) {
    const res = await fetch(`/api/admin/works/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("تعذر حذف العمل");
      return;
    }
    toast.success("تم الحذف");
    await load();
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-2xl font-semibold">الأعمال</div>
          <div className="mt-2 text-sm text-muted-foreground">
            إضافة وتعديل وحذف الأعمال مع الصور.
          </div>
        </div>
        <Button asChild>
          <Link href="/admin/works/new">
            <Plus className="h-4 w-4" />
            إضافة عمل
          </Link>
        </Button>
      </div>

      <Card className="glass p-4">
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : (
          <DataTable
            rows={rows}
            getSearchText={(r) => `${r.titleAr} ${r.slug} ${r.category} ${r.location} ${r.year}`}
            searchPlaceholder="بحث بالعنوان أو الموقع أو التصنيف..."
            columns={[
              { key: "title", header: "العنوان", cell: (r) => r.titleAr },
              { key: "cat", header: "التصنيف", cell: (r) => r.category },
              { key: "loc", header: "الموقع", cell: (r) => r.location },
              { key: "year", header: "السنة", cell: (r) => r.year },
              {
                key: "actions",
                header: "إجراءات",
                cell: (r) => (
                  <div className="flex items-center gap-2">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/admin/works/${r.id}/edit`}>
                        <Pencil className="h-4 w-4" />
                        تعديل
                      </Link>
                    </Button>
                    <ConfirmDialog
                      title="تأكيد الحذف"
                      description="سيتم حذف هذا العمل وجميع صوره من قاعدة البيانات."
                      onConfirm={() => remove(r.id)}
                    >
                      <Button size="sm" variant="destructive">
                        <Trash2 className="h-4 w-4" />
                        حذف
                      </Button>
                    </ConfirmDialog>
                  </div>
                )
              }
            ]}
          />
        )}
      </Card>
    </div>
  );
}

