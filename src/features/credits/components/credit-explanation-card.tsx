import { ShieldCheck } from "lucide-react";

export function CreditExplanationCard() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-ivogo-green">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </div>
        <div className="space-y-2 text-sm leading-5 text-slate-600">
          <p className="font-semibold text-ivogo-black">
            Comment fonctionne le Crédit IvoGo ?
          </p>
          <p>
            Le Crédit IvoGo est accordé lorsqu&apos;un conducteur annule et que
            le trajet n&apos;a réellement pas eu lieu.
          </p>
          <p>
            Le Crédit IvoGo n&apos;est pas de l&apos;argent cash. Il ne peut pas
            être retiré.
          </p>
        </div>
      </div>
    </section>
  );
}
