import { CircleHelp, CircleX, Route } from "lucide-react";

import type { CancellationResponse } from "@/features/disputes/types";

export function DisputeResponseSummary({ responses }: { responses: CancellationResponse[] }) {
  const didNotHappen = responses.filter((response) => response.answer === "TRIP_DID_NOT_HAPPEN").length;
  const happened = responses.filter((response) => response.answer === "TRIP_HAPPENED").length;
  const notSure = responses.filter((response) => response.answer === "NOT_SURE").length;
  return (
    <section className="grid gap-3 sm:grid-cols-3">
      <Summary label="Trajet non effectué" value={didNotHappen} Icon={CircleX} className="bg-orange-50 text-orange-700" />
      <Summary label="Trajet effectué" value={happened} Icon={Route} className="bg-green-50 text-green-700" />
      <Summary label="Incertain" value={notSure} Icon={CircleHelp} className="bg-slate-100 text-slate-600" />
    </section>
  );
}

function Summary({ label, value, Icon, className }: { label: string; value: number; Icon: typeof Route; className: string }) {
  return <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"><span className={`flex size-9 items-center justify-center rounded-lg ${className}`}><Icon className="size-4" aria-hidden="true" /></span><p className="mt-3 text-2xl font-semibold text-ivogo-black">{value}</p><p className="mt-1 text-sm text-slate-500">{label}</p></article>;
}
