import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import { formatFCFA } from "@/features/bookings/lib/fees";
import type { CreditTransaction, CreditTransactionType } from "@/features/credits/types";

type CreditTransactionCardProps = {
  transaction: CreditTransaction;
};

const transactionLabels: Record<CreditTransactionType, string> = {
  CREDIT_GRANTED_DRIVER_CANCELLED: "Crédit accordé",
  CREDIT_USED_RESERVATION: "Crédit utilisé",
  CREDIT_ADJUSTMENT: "Ajustement",
  CREDIT_EXPIRED: "Crédit expiré",
};

export function CreditTransactionCard({
  transaction,
}: CreditTransactionCardProps) {
  const positive = transaction.amount > 0;
  const Icon = positive ? ArrowDownLeft : ArrowUpRight;

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div
          className={
            positive
              ? "flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-ivogo-green"
              : "flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange"
          }
        >
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-ivogo-black">
                {transactionLabels[transaction.type]}
              </p>
              <p className="mt-1 text-sm leading-5 text-slate-500">
                {transaction.description}
              </p>
            </div>
            <p
              className={
                positive
                  ? "shrink-0 text-right font-semibold text-ivogo-green"
                  : "shrink-0 text-right font-semibold text-ivogo-orange"
              }
            >
              {positive ? "+" : "-"}
              {formatFCFA(Math.abs(transaction.amount))}
            </p>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            {formatTransactionDate(transaction.createdAt)}
          </p>
        </div>
      </div>
    </article>
  );
}

function formatTransactionDate(value: string) {
  return new Intl.DateTimeFormat("fr-CI", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
