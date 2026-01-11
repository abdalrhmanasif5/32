import { cn } from "@/lib/utils";

export function SectionTitle({
  title,
  subtitle,
  eyebrow,
  className
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-6", className)}>
      {eyebrow ? (
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7B4EFF]" />
          {eyebrow}
        </div>
      ) : null}
      <div className="text-balance text-2xl font-semibold md:text-3xl">
        <span className="title-underline title-gradient">{title}</span>
      </div>
      {subtitle ? (
        <div className="lead mt-3 text-sm text-muted-foreground md:text-base">
          {subtitle}
        </div>
      ) : null}
    </div>
  );
}

