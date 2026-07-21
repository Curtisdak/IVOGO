import { CheckCircle2, Clock, PlayCircle, QrCode, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { TripStatus } from "@/features/trips/types";

type TripStatusCardProps = {
  status: TripStatus;
};

const statusConfig: Record<
  TripStatus,
  { label: string; description: string; Icon: LucideIcon; tone: string }
> = {
  DRAFT: {
    label: "Brouillon",
    description: "Ce trajet n’est pas encore publié.",
    Icon: Clock,
    tone: "bg-slate-100 text-slate-600",
  },
  PUBLISHED: {
    label: "Publié",
    description: "Les passagers peuvent rejoindre le trajet.",
    Icon: Clock,
    tone: "bg-orange-50 text-ivogo-orange",
  },
  BOARDING: {
    label: "Embarquement",
    description: "Au moins un QR Code a été scanné.",
    Icon: QrCode,
    tone: "bg-green-50 text-ivogo-green",
  },
  STARTED: {
    label: "Trajet démarré",
    description: "Le trajet est en cours.",
    Icon: PlayCircle,
    tone: "bg-green-50 text-ivogo-green",
  },
  COMPLETED: {
    label: "Terminé",
    description: "Le trajet est marqué comme terminé.",
    Icon: CheckCircle2,
    tone: "bg-green-50 text-ivogo-green",
  },
  CANCELLED: {
    label: "Annulé",
    description: "Ce trajet a été annulé.",
    Icon: XCircle,
    tone: "bg-red-50 text-red-600",
  },
  UNDER_REVIEW: {
    label: "En vérification",
    description: "Une action nécessite une vérification IvoGo.",
    Icon: Clock,
    tone: "bg-slate-100 text-slate-600",
  },
};

export function TripStatusCard({ status }: TripStatusCardProps) {
  const config = statusConfig[status];

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${config.tone}`}>
          <config.Icon className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-ivogo-black">{config.label}</p>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            {config.description}
          </p>
        </div>
      </div>
    </section>
  );
}
