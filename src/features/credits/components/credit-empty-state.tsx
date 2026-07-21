import { Wallet } from "lucide-react";

export function CreditEmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center">
      <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
        <Wallet className="size-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-ivogo-black">
        Aucun mouvement de crédit pour le moment.
      </h3>
      <p className="mt-2 text-sm leading-5 text-slate-500">
        Les crédits accordés ou utilisés apparaîtront ici sous forme de ledger.
      </p>
    </div>
  );
}
