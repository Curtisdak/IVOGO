import type { LucideIcon } from "lucide-react";
import { SearchX } from "lucide-react";

export function AdminEmptyState({
  title,
  description,
  Icon = SearchX,
}: {
  title: string;
  description: string;
  Icon?: LucideIcon;
}) {
  return (
    <section className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
      <span className="mx-auto flex size-11 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-semibold text-ivogo-black">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </section>
  );
}
