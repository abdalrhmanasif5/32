import Link from "next/link";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type PackageCardData = {
  nameAr: string;
  priceTextAr: string;
  featuresAr: string[];
  isPopular: boolean;
};

export function PackageCard({ pkg }: { pkg: PackageCardData }) {
  return (
    <Card className="glass hover-glow relative overflow-hidden p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-[#5B2EFF]/10 via-transparent to-[#7B4EFF]/10" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <div className="text-base font-semibold">{pkg.nameAr}</div>
          {pkg.isPopular ? <Badge>الأكثر طلباً</Badge> : null}
        </div>
        <div className="mt-3 text-sm text-muted-foreground">{pkg.priceTextAr}</div>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          {pkg.featuresAr.map((f) => (
            <li key={f} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B4EFF]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Button asChild className="w-full">
            <Link href={`/contact?plan=${encodeURIComponent(pkg.nameAr)}`}>
              اطلب عرض سعر
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}

