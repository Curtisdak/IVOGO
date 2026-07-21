import { Flag } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";

export function ReportEmptyState() {
  return (
    <EmptyState
      title="Aucun signalement pour le moment"
      description="Vos signalements et leur état d'avancement apparaîtront ici."
      Icon={Flag}
    />
  );
}
