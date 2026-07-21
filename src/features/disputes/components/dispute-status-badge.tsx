import { Badge } from "@/components/ui/badge";
import type { DisputeStatus } from "@/features/disputes/types";
import { cn } from "@/lib/utils";

const labels: Record<DisputeStatus, string> = {
  PENDING_CONFIRMATION: "Confirmations attendues",
  UNDER_REVIEW: "Vérification manuelle",
  CREDIT_APPROVED: "Crédit suggéré",
  CREDIT_REJECTED: "Crédit non retenu",
  RESOLVED: "Résolu",
};

const classes: Record<DisputeStatus, string> = {
  PENDING_CONFIRMATION: "border-orange-200 bg-orange-50 text-orange-700",
  UNDER_REVIEW: "border-amber-200 bg-amber-50 text-amber-700",
  CREDIT_APPROVED: "border-green-200 bg-green-50 text-green-700",
  CREDIT_REJECTED: "border-red-200 bg-red-50 text-red-700",
  RESOLVED: "border-slate-200 bg-slate-100 text-slate-600",
};

export function DisputeStatusBadge({ status }: { status: DisputeStatus }) {
  return (
    <Badge variant="outline" className={cn("font-semibold", classes[status])}>
      {labels[status]}
    </Badge>
  );
}
