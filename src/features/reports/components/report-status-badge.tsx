import { Badge } from "@/components/ui/badge";
import { getReportStatusLabel } from "@/features/reports/lib/report-status";
import type { ReportStatus } from "@/features/reports/types";
import { cn } from "@/lib/utils";

const statusClasses: Record<ReportStatus, string> = {
  OPEN: "border-orange-200 bg-orange-50 text-orange-700",
  UNDER_REVIEW: "border-amber-200 bg-amber-50 text-amber-700",
  RESOLVED: "border-green-200 bg-green-50 text-green-700",
  REJECTED: "border-slate-200 bg-slate-100 text-slate-600",
};

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  return (
    <Badge variant="outline" className={cn("font-semibold", statusClasses[status])}>
      {getReportStatusLabel(status)}
    </Badge>
  );
}
