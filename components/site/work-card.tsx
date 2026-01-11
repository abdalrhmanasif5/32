import Link from "next/link";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export type WorkCardData = {
  slug: string;
  titleAr: string;
  location: string;
  year: number;
  category: string;
  coverImage: string;
};

export function WorkCard({ work }: { work: WorkCardData }) {
  return (
    <Card className="glass hover-glow overflow-hidden">
      <Link href={`/works/${work.slug}`} className="block">
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={work.coverImage}
            alt={work.titleAr}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute bottom-3 right-3">
            <Badge>{work.category}</Badge>
          </div>
        </div>
        <div className="p-4">
          <div className="text-sm font-semibold">{work.titleAr}</div>
          <div className="mt-1 text-xs text-muted-foreground">
            {work.location} • {work.year}
          </div>
        </div>
      </Link>
    </Card>
  );
}

