"use client";

import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { CreditBalanceCard } from "@/features/credits/components/credit-balance-card";
import { CreditEmptyState } from "@/features/credits/components/credit-empty-state";
import { CreditTransactionCard } from "@/features/credits/components/credit-transaction-card";
import { getCreditBalance } from "@/features/credits/lib/credit-calculations";
import { readCreditTransactions } from "@/features/credits/lib/credit-storage";
import type { CreditTransaction } from "@/features/credits/types";

export default function CreditHistoryPage() {
  const [transactions, setTransactions] = useState<CreditTransaction[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setTransactions(readCreditTransactions());
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const sortedTransactions = [...transactions].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()
  );

  return (
    <MobileShell>
      <MobileHeader backHref="/credit" title="Historique" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Ledger</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Historique du crédit
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Le solde est calculé depuis chaque mouvement de crédit.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <CreditBalanceCard balance={getCreditBalance(transactions)} />
        </MotionSection>

        <MotionSection delay={0.16}>
          {!ready ? (
            <p className="text-sm text-slate-500">Chargement...</p>
          ) : sortedTransactions.length === 0 ? (
            <CreditEmptyState />
          ) : (
            <div className="grid gap-3">
              {sortedTransactions.map((transaction) => (
                <CreditTransactionCard
                  key={transaction.id}
                  transaction={transaction}
                />
              ))}
            </div>
          )}
        </MotionSection>
      </div>
    </MobileShell>
  );
}
