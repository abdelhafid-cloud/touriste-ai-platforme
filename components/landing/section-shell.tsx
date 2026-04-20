import { cn } from "@/lib/utils";

type SectionShellProps = {
  id: string;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
};

export function SectionShell({
  id,
  className,
  innerClassName,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      data-section={id}
      className={cn("scroll-mt-28 py-16 md:py-24", className)}
    >
      <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-8", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
