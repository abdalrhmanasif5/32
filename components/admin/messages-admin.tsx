"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/admin/data-table";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { Skeleton } from "@/components/site/skeletons";

type Row = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export function MessagesAdmin() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<Row[]>([]);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/messages", { cache: "no-store" });
    const data = (await res.json().catch(() => null)) as any;
    setRows(data?.messages ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function markRead(id: string) {
    const res = await fetch(`/api/admin/messages/${id}`, { method: "PATCH" });
    if (!res.ok) {
      toast.error("تعذر التحديث");
      return;
    }
    toast.success("تم وضعها كمقروءة");
    await load();
  }

  async function remove(id: string) {
    const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("تعذر الحذف");
      return;
    }
    toast.success("تم الحذف");
    await load();
  }

  return (
    <div>
      <div className="mb-6">
        <div className="text-2xl font-semibold">الرسائل</div>
        <div className="mt-2 text-sm text-muted-foreground">
          قراءة الرسائل ووضعها كمقروءة.
        </div>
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
            getSearchText={(r) => `${r.name} ${r.phone} ${r.email ?? ""} ${r.subject} ${r.message}`}
            columns={[
              {
                key: "status",
                header: "الحالة",
                cell: (r) => (r.isRead ? "مقروءة" : "جديدة")
              },
              { key: "name", header: "الاسم", cell: (r) => r.name },
              { key: "phone", header: "الهاتف", cell: (r) => r.phone },
              { key: "subject", header: "الموضوع", cell: (r) => r.subject },
              {
                key: "actions",
                header: "إجراءات",
                cell: (r) => (
                  <div className="flex flex-wrap items-center gap-2">
                    {!r.isRead ? (
                      <Button size="sm" variant="outline" onClick={() => markRead(r.id)}>
                        وضع كمقروء
                      </Button>
                    ) : null}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        toast.message(r.subject, {
                          description: `${r.name} — ${r.phone}\n\n${r.message}`
                        })
                      }
                    >
                      عرض
                    </Button>
                    <ConfirmDialog
                      title="تأكيد الحذف"
                      description="سيتم حذف الرسالة نهائياً."
                      onConfirm={() => remove(r.id)}
                    >
                      <Button size="sm" variant="destructive">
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

