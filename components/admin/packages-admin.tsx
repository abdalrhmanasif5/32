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

type Row = {
  id: string;
  nameAr: string;
  priceTextAr: string;
  isPopular: boolean;
};

export function PackagesAdmin() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<Row[]>([]);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/packages", { cache: "no-store" });
    const data = (await res.json().catch(() => null)) as any;
    setRows(
      (data?.packages ?? []).map((p: any) => ({
        id: p.id,
        nameAr: p.nameAr,
        priceTextAr: p.priceTextAr,
        isPopular: !!p.isPopular
      }))
    );
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id: string) {
    const res = await fetch(`/api/admin/packages/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("تعذر الحذف");
      return;
    }
    toast.success("تم الحذف");
    await load();
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-2xl font-semibold">الباقات</div>
          <div className="mt-2 text-sm text-muted-foreground">إدارة الباقات.</div>
        </div>
        <Button asChild>
          <Link href="/admin/packages/new">
            <Plus className="h-4 w-4" />
            إضافة باقة
          </Link>
        </Button>
      </div>

      <Card className="glass p-4">
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-56 w-full" />
          </div>
        ) : (
          <DataTable
            rows={rows}
            getSearchText={(r) => `${r.nameAr} ${r.priceTextAr} ${r.isPopular ? "popular" : ""}`}
            columns={[
              { key: "name", header: "الاسم", cell: (r) => r.nameAr },
              { key: "price", header: "السعر", cell: (r) => r.priceTextAr },
              { key: "pop", header: "مميزة", cell: (r) => (r.isPopular ? "نعم" : "—") },
              {
                key: "actions",
                header: "إجراءات",
                cell: (r) => (
                  <div className="flex items-center gap-2">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/admin/packages/${r.id}/edit`}>
                        <Pencil className="h-4 w-4" />
                        تعديل
                      </Link>
                    </Button>
                    <ConfirmDialog
                      title="تأكيد الحذف"
                      description="سيتم حذف هذه الباقة."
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

