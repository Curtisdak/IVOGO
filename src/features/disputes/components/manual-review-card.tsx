import { Scale } from "lucide-react";

export function ManualReviewCard() {
  return (
    <section className="rounded-lg border border-amber-200 bg-amber-50 p-4">
      <div className="flex gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white">
          <Scale className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-ivogo-black">Vérification manuelle</p>
          <p className="mt-1 text-sm leading-5 text-slate-600">
            Les réponses sont différentes. Ce litige doit être vérifié manuellement.
          </p>
        </div>
      </div>
    </section>
  );
}
