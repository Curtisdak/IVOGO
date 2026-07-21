import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ActionCardProps = {
  title: string;
  description: string;
  href: string;
  Icon: LucideIcon;
  tone?: "orange" | "green";
};

const toneClasses = {
  orange: "bg-[#fff1e4] text-[#ff7a00]",
  green: "bg-[#e8f4ec] text-[#16a34a]",
};

export function ActionCard({
  title,
  description,
  href,
  Icon,
  tone = "orange",
}: ActionCardProps) {
  return (
    <Link
      href={href}
      className="ivogo-card group block p-4 transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(7,27,18,0.12)]"
    >
      <div
        className={cn(
          "mb-4 flex size-12 items-center justify-center rounded-full",
          toneClasses[tone]
        )}
      >
        <Icon className="size-6" aria-hidden="true" />
      </div>
      <h3 className="text-base font-black text-[#071b12]">{title}</h3>
      <p className="mt-1 text-sm leading-5 text-[#68716c]">{description}</p>
    </Link>
  );
}
