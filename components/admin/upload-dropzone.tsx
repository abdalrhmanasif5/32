"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

async function uploadOne(file: File) {
  const form = new FormData();
  form.set("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: form });
  const data = (await res.json().catch(() => null)) as { path?: string; error?: string } | null;
  if (!res.ok || !data?.path) throw new Error(data?.error || "Upload failed");
  return data.path;
}

export function UploadDropzone({
  multiple = false,
  onUploaded
}: {
  multiple?: boolean;
  onUploaded: (paths: string[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <Card className="glass p-4">
      <div className="text-sm font-semibold">رفع الصور</div>
      <div className="mt-2 text-xs text-muted-foreground">
        يدعم JPG/PNG/WebP — حد أقصى 5MB لكل صورة.
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={loading}
          onClick={() => inputRef.current?.click()}
        >
          {loading ? "جارٍ الرفع..." : multiple ? "اختر صور" : "اختر صورة"}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple={multiple}
          className="hidden"
          onChange={async (e) => {
            const files = Array.from(e.target.files ?? []);
            if (!files.length) return;
            setLoading(true);
            try {
              const paths: string[] = [];
              for (const f of files) {
                const p = await uploadOne(f);
                paths.push(p);
              }
              onUploaded(paths);
              toast.success("تم رفع الصور");
              e.target.value = "";
            } catch (err: any) {
              toast.error(err?.message || "فشل رفع الصور");
            } finally {
              setLoading(false);
            }
          }}
        />
      </div>
    </Card>
  );
}

