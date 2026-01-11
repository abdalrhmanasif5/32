import { SectionTitle } from "@/components/site/section-title";
import { WorksBrowser } from "@/components/site/works-browser";

export const dynamic = "force-dynamic";

export default function WorksPage() {
  return (
    <div className="container py-12">
      <SectionTitle
        eyebrow="Works"
        title="الأعمال"
        subtitle="نماذج مختارة من مشاريعنا — ابحث وفلتر حسب التصنيف."
      />
      <WorksBrowser />
    </div>
  );
}

