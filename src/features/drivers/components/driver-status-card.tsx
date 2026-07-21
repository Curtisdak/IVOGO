import { Clock, ShieldCheck, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { DriverStatus } from "@/features/drivers/types";

type DriverStatusCardProps = {
  status: DriverStatus;
  completedSteps: number;
  totalSteps: number;
};

const statusCopy: Record<
  DriverStatus,
  { title: string; description: string; tone: string; Icon: LucideIcon }
> = {
  NOT_STARTED: {
    title: "Non commencée",
    description: "Ajoutez vos documents pour devenir conducteur IvoGo.",
    tone: "bg-slate-100 text-slate-600",
    Icon: Clock,
  },
  IN_PROGRESS: {
    title: "Vérification en cours",
    description: "Continuez les étapes pour envoyer votre profil.",
    tone: "bg-orange-50 text-ivogo-orange",
    Icon: Clock,
  },
  PENDING_REVIEW: {
    title: "En attente de validation",
    description: "Un badge Conducteur vérifié sera affiché après validation.",
    tone: "bg-orange-50 text-ivogo-orange",
    Icon: Clock,
  },
  VERIFIED: {
    title: "Conducteur vérifié",
    description: "Vous pouvez publier des trajets et recevoir des réservations.",
    tone: "bg-green-50 text-ivogo-green",
    Icon: ShieldCheck,
  },
  REJECTED: {
    title: "Vérification rejetée",
    description: "Vérifiez vos informations et soumettez à nouveau.",
    tone: "bg-red-50 text-red-600",
    Icon: XCircle,
  },
};

export function DriverStatusCard({
  status,
  completedSteps,
  totalSteps,
}: DriverStatusCardProps) {
  const copy = statusCopy[status];
  const progress = Math.round((completedSteps / totalSteps) * 100);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${copy.tone}`}>
          <copy.Icon className="size-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-ivogo-black">{copy.title}</p>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            {copy.description}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-ivogo-black">Progression</span>
          <span className="text-slate-500">{progress}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-ivogo-orange"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
