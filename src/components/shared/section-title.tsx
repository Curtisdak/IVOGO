import { cn } from "@/lib/utils";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <h2 className="text-xl font-black leading-6 text-[#071b12]">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-sm leading-5 text-[#68716c]">{subtitle}</p>
      ) : null}
    </div>
  );
}
