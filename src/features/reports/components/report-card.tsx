import { ArrowRight, CalendarDays, Flag } from "lucide-react";
import Link from "next/link";

import { ReportStatusBadge } from "@/features/reports/components/report-status-badge";
import { getReportCategory } from "@/features/reports/lib/report-categories";
import { getReportPriorityLabel } from "@/features/reports/lib/report-status";
import type { Report } from "@/features/reports/types";

export function ReportCard({ report }: { report: Report }) {
  const category = getReportCategory(report.category);

  return (
    <Link
      href={`/reports/${report.id}`}
      className="block w-full min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
        <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-ivogo-green">
          <Flag className="size-4 shrink-0" aria-hidden="true" />
          <span className="block min-w-0 truncate">{category.label}</span>
        </div>
        <ReportStatusBadge status={report.status} />
      </div>
      <h2 className="mt-3 break-words text-lg font-semibold leading-6 text-ivogo-black">
        {report.title}
      </h2>
      <p className="mt-2 line-clamp-2 break-words text-sm leading-5 text-slate-500">
        {report.description}
      </p>
      <div className="mt-4 grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <span className="font-semibold text-slate-700">
            {getReportPriorityLabel(report.priority)}
          </span>
          <span className="flex items-center gap-1">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {formatReportDate(report.createdAt)}
          </span>
        </div>
        <ArrowRight className="size-4 shrink-0 text-ivogo-green" aria-hidden="true" />
      </div>
    </Link>
  );
}

function formatReportDate(value: string) {
  return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium" }).format(
    new Date(value)
  );
}
