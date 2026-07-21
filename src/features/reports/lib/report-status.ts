import type {
  ReportPriority,
  ReportStatus,
} from "@/features/reports/types";

const statusLabels: Record<ReportStatus, string> = {
  OPEN: "Ouvert",
  UNDER_REVIEW: "En cours d'examen",
  RESOLVED: "Résolu",
  REJECTED: "Rejeté",
};

const priorityLabels: Record<ReportPriority, string> = {
  LOW: "Normal",
  MEDIUM: "Important",
  HIGH: "Urgent",
};

export function getReportStatusLabel(status: ReportStatus) {
  return statusLabels[status];
}

export function getReportPriorityLabel(priority: ReportPriority) {
  return priorityLabels[priority];
}
