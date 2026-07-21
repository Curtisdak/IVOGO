import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type SettingsMenuCardProps = {
  title: string;
  description: string;
  href: string;
  Icon: LucideIcon;
};

export function SettingsMenuCard({
  title,
  description,
  href,
  Icon,
}: SettingsMenuCardProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-ivogo-black">{title}</p>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>
    </Link>
  );
}
