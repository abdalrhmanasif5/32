import Link from "next/link";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export type AddonCardData = {
  titleAr: string;
  priceTextAr: string;
  descriptionAr: string;
};

export function AddonCard({ addon }: { addon: AddonCardData }) {
  return (
    <Card className="glass hover-glow p-6">
      <div className="text-sm font-semibold">{addon.titleAr}</div>
      <div className="mt-1 text-xs text-muted-foreground">{addon.priceTextAr}</div>
      <div className="mt-3 text-sm text-muted-foreground">{addon.descriptionAr}</div>
      <div className="mt-5">
        <Button asChild variant="outline" size="sm">
          <Link href={`/contact?addon=${encodeURIComponent(addon.titleAr)}`}>
            طلب هذه الإضافة
          </Link>
        </Button>
      </div>
    </Card>
  );
}

