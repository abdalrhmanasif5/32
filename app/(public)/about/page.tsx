import { SectionTitle } from "@/components/site/section-title";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";

export default function AboutPage() {
  const values = ["الجودة", "الأمانة", "الالتزام", "الإبداع"] as const;

  return (
    <div className="container py-12">
      <SectionTitle
        eyebrow="About"
        title="من نحن"
        subtitle="علامة عراقية رسمية في المقاولات والعقار — تنفيذ دقيق، تواصل واضح، وتسليم بوقت محسوب."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <Card className="glass p-6">
            <div className="text-sm font-semibold">قصتنا</div>
            <div className="mt-3 whitespace-pre-line text-sm text-muted-foreground">
              نحن في شركة الترابط الحديث للمقاولات العامة نؤمن بأن الثقة تُبنى
              بالتفاصيل: جودة المواد، دقة التنفيذ، واحترام الوقت. نعمل وفق نهج
              واضح يبدأ من فهم احتياجات العميل، مروراً بالتخطيط وإدارة المشروع،
              وصولاً لتسليم نهائي بمستوى يليق باسمنا.
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="glass p-6">
            <div className="text-sm font-semibold">قيمنا</div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {values.map((v) => (
                <div
                  key={v}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-sm hover-glow"
                >
                  {v}
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>

      <div className="mt-10">
        <SectionTitle title="منهج العمل" subtitle="عملية بسيطة واحترافية." />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              t: "تقييم واحتياجات",
              d: "نستمع لتفاصيل المشروع ونحدد نطاق العمل والمعايير."
            },
            {
              t: "خطة وتنفيذ",
              d: "جدولة واضحة، متابعة جودة، وتنسيق فرق العمل."
            },
            {
              t: "تسليم وضمان",
              d: "تسليم نهائي وتوثيق ومتابعة ما بعد التنفيذ عند الحاجة."
            }
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 0.06}>
              <Card className="glass hover-glow p-6">
                <div className="text-sm font-semibold">{x.t}</div>
                <div className="mt-2 text-sm text-muted-foreground">{x.d}</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

