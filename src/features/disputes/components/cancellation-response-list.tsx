import { CircleHelp, CircleX, Route } from "lucide-react";

import type {
  CancellationAnswer,
  CancellationResponse,
} from "@/features/disputes/types";

const answerMeta: Record<
  CancellationAnswer,
  { label: string; Icon: typeof Route; className: string }
> = {
  TRIP_DID_NOT_HAPPEN: {
    label: "Le trajet n'a pas eu lieu",
    Icon: CircleX,
    className: "bg-orange-50 text-orange-700",
  },
  TRIP_HAPPENED: {
    label: "Le trajet a eu lieu",
    Icon: Route,
    className: "bg-green-50 text-green-700",
  },
  NOT_SURE: {
    label: "Réponse incertaine",
    Icon: CircleHelp,
    className: "bg-slate-100 text-slate-600",
  },
};

export function CancellationResponseList({
  responses,
}: {
  responses: CancellationResponse[];
}) {
  if (responses.length === 0) {
    return (
      <section className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-sm leading-5 text-slate-500">
        Aucune réponse voyageur pour le moment.
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="font-semibold text-ivogo-black">Réponses reçues</h2>
      <div className="mt-3 divide-y divide-slate-100">
        {responses.map((response) => {
          const meta = answerMeta[response.answer];
          const Icon = meta.Icon;

          return (
            <div key={response.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-start gap-3">
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${meta.className}`}>
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ivogo-black">
                    {response.userName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">{meta.label}</p>
                  {response.comment ? (
                    <p className="mt-2 text-sm leading-5 text-slate-500">
                      {response.comment}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
