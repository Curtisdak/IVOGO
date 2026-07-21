import { ShieldCheck } from "lucide-react";

export function ReportSafetyNote() {
  return (
    <section className="rounded-lg border border-green-100 bg-green-50 p-4">
      <div className="flex gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-green text-white">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-ivogo-black">Communauté protégée</p>
          <p className="mt-1 text-sm leading-5 text-slate-600">
            IvoGo examine les signalements pour protéger la communauté.
          </p>
        </div>
      </div>
    </section>
  );
}
