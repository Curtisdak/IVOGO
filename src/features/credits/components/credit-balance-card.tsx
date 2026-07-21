import { Wallet } from "lucide-react";

import { formatFCFA } from "@/features/bookings/lib/fees";

type CreditBalanceCardProps = {
  balance: number;
};

export function CreditBalanceCard({ balance }: CreditBalanceCardProps) {
  return (
    <section className="rounded-lg bg-ivogo-black p-5 text-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-ivogo-orange">
            Solde disponible
          </p>
          <p className="mt-2 text-4xl font-semibold leading-tight">
            {formatFCFA(balance)}
          </p>
        </div>
        <div className="flex size-12 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
          <Wallet className="size-6" aria-hidden="true" />
        </div>
      </div>
      <p className="mt-4 text-sm leading-5 text-white/72">
        Utilisez votre crédit pour réduire vos prochaines réservations.
      </p>
    </section>
  );
}
