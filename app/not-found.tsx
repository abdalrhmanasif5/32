import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BRAND } from "@/lib/brand";

export default function NotFound() {
  return (
    <div className="container flex min-h-[70dvh] items-center justify-center py-16">
      <Card className="glass w-full max-w-lg p-8 text-center">
        <div className="text-4xl font-semibold">404</div>
        <div className="mt-3 text-lg font-semibold">الصفحة غير موجودة</div>
        <div className="mt-2 text-sm text-muted-foreground">
          الرابط غير صحيح أو تم نقل الصفحة. يمكنك العودة للصفحة الرئيسية أو التواصل معنا.
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href="/">العودة للرئيسية</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">تواصل الآن</Link>
          </Button>
        </div>
        <div className="mt-6 text-xs text-muted-foreground">
          {BRAND.companyEn} — {BRAND.sloganAr}
        </div>
      </Card>
    </div>
  );
}

