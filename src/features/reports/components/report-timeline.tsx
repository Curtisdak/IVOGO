import { Check, Clock3 } from "lucide-react";

import type { ReportStatus } from "@/features/reports/types";
import { cn } from "@/lib/utils";

const timelineSteps = [
  "Signalement envoyé",
  "En attente d'examen",
  "Décision IvoGo",
];

export function ReportTimeline({ status }: { status: ReportStatus }) {
  const activeIndex =
    status === "OPEN" ? 0 : status === "UNDER_REVIEW" ? 1 : 2;

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="font-semibold text-ivogo-black">Suivi du signalement</h2>
      <div className="mt-4 space-y-0">
        {timelineSteps.map((step, index) => {
          const reached = index <= activeIndex;
          const current = index === activeIndex;

          return (
            <div key={step} className="grid grid-cols-[32px_1fr] gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full border",
                    reached
                      ? "border-ivogo-green bg-ivogo-green text-white"
                      : "border-slate-200 bg-white text-slate-400"
                  )}
                >
                  {reached && !current ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : (
                    <Clock3 className="size-4" aria-hidden="true" />
                  )}
                </div>
                {index < timelineSteps.length - 1 ? (
                  <div
                    className={cn(
                      "h-10 w-px",
                      index < activeIndex ? "bg-ivogo-green" : "bg-slate-200"
                    )}
                  />
                ) : null}
              </div>
              <div className="pt-1">
                <p
                  className={cn(
                    "text-sm font-semibold",
                    reached ? "text-ivogo-black" : "text-slate-400"
                  )}
                >
                  {step}
                </p>
                {current ? (
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {status === "REJECTED"
                      ? "Le dossier a été examiné et n'a pas été retenu."
                      : status === "RESOLVED"
                        ? "Une décision a été enregistrée pour ce dossier."
                        : "Cette étape est en cours dans le prototype."}
                  </p>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
