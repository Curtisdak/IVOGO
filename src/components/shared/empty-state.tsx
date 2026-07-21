import type { LucideIcon } from "lucide-react";
import { Search } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  Icon?: LucideIcon;
};

export function EmptyState({
  title,
  description,
  Icon = Search,
}: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center shadow-sm">
      <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
        <Icon className="size-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ivogo-black">{title}</h3>
      <p className="mt-2 text-sm leading-5 text-slate-500">{description}</p>
    </div>
  );
}
