import { cn } from "@/lib/utils";

type SectionTitleProps = {
  label: string;
  title: string;
  arabicTitle?: string;
  description: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionTitle({
  label,
  title,
  arabicTitle,
  description,
  align = "left",
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("space-y-4", align === "center" && "text-center", className)}>
      <span className="inline-flex rounded-full border border-[#c7cfdb] bg-white/72 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#324867]">
        {label}
      </span>
      <h2 className="font-heading text-3xl font-semibold leading-tight text-[#202A3B] md:text-5xl">
        {title}
      </h2>
      {arabicTitle ? (
        <h3
          dir="rtl"
          lang="ar"
          className="font-arabic-heading text-2xl font-semibold leading-tight text-[#324867] md:text-4xl"
        >
          {arabicTitle}
        </h3>
      ) : null}
      <p className="max-w-2xl text-base leading-relaxed text-[#324867] md:text-lg">
        {description}
      </p>
    </div>
  );
}
