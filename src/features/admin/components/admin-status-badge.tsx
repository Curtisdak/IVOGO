import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const labels: Record<string, string> = {
  NOT_STARTED: "Non commencé",
  IN_PROGRESS: "En cours",
  PENDING_REVIEW: "À examiner",
  VERIFIED: "Vérifié",
  REJECTED: "Rejeté",
  OPEN: "Ouvert",
  UNDER_REVIEW: "En examen",
  RESOLVED: "Résolu",
  PENDING_CONFIRMATION: "Confirmations attendues",
  CREDIT_APPROVED: "Crédit approuvé",
  CREDIT_REJECTED: "Crédit rejeté",
  ACTIVE: "Actif",
  WATCHLIST: "Surveillance",
  SUSPENDED: "Suspendu",
  PUBLISHED: "Publié",
  BOARDING: "Embarquement",
  STARTED: "Commencé",
  COMPLETED: "Terminé",
  CANCELLED: "Annulé",
  VISIBLE: "Visible",
  FLAGGED: "Signalé",
  HIDDEN: "Masqué",
  NORMAL: "Normal",
  IMPORTANT: "Important",
  URGENT: "Urgent",
};

export function AdminStatusBadge({ status }: { status: string }) {
  const positive = ["VERIFIED", "RESOLVED", "ACTIVE", "COMPLETED", "VISIBLE", "CREDIT_APPROVED"].includes(status);
  const negative = ["REJECTED", "SUSPENDED", "HIDDEN", "CREDIT_REJECTED", "CANCELLED", "URGENT"].includes(status);
  const warning = ["PENDING_REVIEW", "UNDER_REVIEW", "PENDING_CONFIRMATION", "WATCHLIST", "FLAGGED", "IMPORTANT"].includes(status);
  return (
    <Badge
      variant="outline"
      className={cn(
        "whitespace-nowrap font-semibold",
        positive && "border-green-200 bg-green-50 text-green-700",
        negative && "border-red-200 bg-red-50 text-red-700",
        warning && "border-orange-200 bg-orange-50 text-orange-700",
        !positive && !negative && !warning && "border-slate-200 bg-slate-100 text-slate-600"
      )}
    >
      {labels[status] ?? status.replaceAll("_", " ")}
    </Badge>
  );
}
