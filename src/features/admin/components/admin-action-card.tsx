import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function AdminActionCard({
  href,
  title,
  description,
  count,
  Icon,
}: {
  href: string;
  title: string;
  description: string;
  count?: number;
  Icon: LucideIcon;
}) {
  return (
    <Link href={href} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 font-semibold text-ivogo-black">
          {title}
          {typeof count === "number" ? <span className="rounded-full bg-ivogo-black px-2 py-0.5 text-xs text-white">{count}</span> : null}
        </span>
        <span className="mt-1 block text-sm leading-5 text-slate-500">{description}</span>
      </span>
      <ArrowRight className="size-4 shrink-0 text-slate-400" aria-hidden="true" />
    </Link>
  );
}
