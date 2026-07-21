import { ArrowRight, CalendarDays, Flag, Route } from "lucide-react";
import Link from "next/link";

import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import { getReportCategory } from "@/features/reports/lib/report-categories";
import { getReportPriorityLabel } from "@/features/reports/lib/report-status";
import type { Report } from "@/features/reports/types";

export function ReportAdminCard({ report }: { report: Report }) {
  return (
    <Link href={`/admin/reports/${report.id}`} className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-ivogo-green"><Flag className="size-4" aria-hidden="true" />{getReportCategory(report.category).label}</div>
        <AdminStatusBadge status={report.status} />
      </div>
      <h2 className="mt-3 text-lg font-semibold text-ivogo-black">{report.title}</h2>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{report.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span>Par {report.userName}</span>
        {report.tripId ? <span className="flex items-center gap-1"><Route className="size-3.5" aria-hidden="true" />{report.tripId}</span> : null}
        <span className="font-semibold text-slate-700">{getReportPriorityLabel(report.priority)}</span>
        <span className="flex items-center gap-1"><CalendarDays className="size-3.5" aria-hidden="true" />{formatDate(report.createdAt)}</span>
        <ArrowRight className="ml-auto size-4 text-slate-400" aria-hidden="true" />
      </div>
    </Link>
  );
}

function formatDate(value: string) { return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium" }).format(new Date(value)); }
