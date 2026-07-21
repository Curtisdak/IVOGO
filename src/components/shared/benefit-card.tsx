import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type BenefitCardProps = {
  title: string;
  description?: string;
  Icon: LucideIcon;
  tone?: "orange" | "green" | "white";
  className?: string;
};

const toneClasses = {
  orange: "bg-ivogo-orange/12 text-ivogo-orange ring-ivogo-orange/20",
  green: "bg-ivogo-green/12 text-ivogo-green ring-ivogo-green/20",
  white: "bg-white/10 text-white ring-white/15",
};

export function BenefitCard({
  title,
  description,
  Icon,
  tone = "orange",
  className,
}: BenefitCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-white/10 bg-white/[0.06] p-3 text-left",
        className
      )}
    >
      <div
        className={cn(
          "mb-3 flex size-9 items-center justify-center rounded-lg ring-1",
          toneClasses[tone]
        )}
      >
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-semibold leading-5 text-white">{title}</h3>
      {description ? (
        <p className="mt-1 text-sm leading-5 text-white/68">{description}</p>
      ) : null}
    </div>
  );
}
