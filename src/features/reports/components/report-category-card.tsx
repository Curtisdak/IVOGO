import { ShieldAlert } from "lucide-react";

import type { ReportCategoryOption } from "@/features/reports/lib/report-categories";
import { cn } from "@/lib/utils";

type ReportCategoryCardProps = {
  category: ReportCategoryOption;
  selected: boolean;
  onSelect: () => void;
};

export function ReportCategoryCard({
  category,
  selected,
  onSelect,
}: ReportCategoryCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg border bg-white p-3 text-left transition",
        selected
          ? "border-ivogo-orange ring-2 ring-orange-100"
          : "border-slate-200 hover:border-slate-300"
      )}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg",
          selected
            ? "bg-ivogo-orange text-ivogo-black"
            : "bg-slate-100 text-slate-500"
        )}
      >
        <ShieldAlert className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ivogo-black">
          {category.label}
        </span>
        <span className="mt-1 block text-xs leading-5 text-slate-500">
          {category.description}
        </span>
      </span>
    </button>
  );
}
