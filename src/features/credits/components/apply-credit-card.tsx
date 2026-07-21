"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { formatFCFA } from "@/features/bookings/lib/fees";
import { getCreditBalance, useCreditForReservation } from "@/features/credits/lib/credit-calculations";
import { readCreditTransactions } from "@/features/credits/lib/credit-storage";
import { cn } from "@/lib/utils";

type ApplyCreditCardProps = {
  tripId: string;
  seats: number;
  reservationFeeTotal: number;
};

export function ApplyCreditCard({
  tripId,
  seats,
  reservationFeeTotal,
}: ApplyCreditCardProps) {
  const [ready, setReady] = useState(false);
  const [availableCredit, setAvailableCredit] = useState(0);
  const [applyCredit, setApplyCredit] = useState(true);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setAvailableCredit(getCreditBalance(readCreditTransactions()));
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const appliedCreditResult = useCreditForReservation({
    availableCredit,
    reservationFeeTotal,
  });
  const creditResult = applyCredit
    ? appliedCreditResult
    : {
        creditUsed: 0,
        amountToPayNow: reservationFeeTotal,
      };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-ivogo-black">Crédit IvoGo</p>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            Le crédit réduit uniquement les frais de réservation IvoGo.
          </p>
        </div>
        <button
          type="button"
          disabled={!ready || availableCredit === 0}
          onClick={() => setApplyCredit((currentValue) => !currentValue)}
          className={cn(
            "rounded-lg px-3 py-2 text-xs font-semibold transition",
            applyCredit && availableCredit > 0
              ? "bg-ivogo-orange text-ivogo-black"
              : "bg-slate-100 text-slate-500"
          )}
        >
          Utiliser mon Crédit IvoGo
        </button>
      </div>

      <div className="mt-4 grid gap-3 rounded-lg bg-slate-50 p-3">
        <CreditRow
          label="Frais de réservation IvoGo"
          value={formatFCFA(reservationFeeTotal)}
        />
        <CreditRow
          label="Crédit IvoGo disponible"
          value={ready ? formatFCFA(availableCredit) : "Chargement..."}
        />
        <CreditRow
          label="Crédit utilisé"
          value={`-${formatFCFA(creditResult.creditUsed)}`}
        />
        <CreditRow
          label="À payer maintenant"
          value={formatFCFA(creditResult.amountToPayNow)}
          strong
        />
      </div>

      <p className="mt-3 text-xs leading-5 text-slate-500">
        En production, l&apos;utilisation du crédit devra être validée côté
        serveur pour éviter la fraude.
      </p>

      <Link
        href={`/trips/${tripId}/reserve/payment?seats=${seats}&creditUsed=${creditResult.creditUsed}`}
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-4 h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
        )}
      >
        Payer la réservation
      </Link>
    </section>
  );
}

function CreditRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm leading-5 text-slate-500">{label}</span>
      <span
        className={
          strong
            ? "text-right text-base font-semibold text-ivogo-orange"
            : "text-right text-sm font-semibold text-ivogo-black"
        }
      >
        {value}
      </span>
    </div>
  );
}
