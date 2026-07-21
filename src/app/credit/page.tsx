"use client";

import Link from "next/link";
import { PlusCircle, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { Button, buttonVariants } from "@/components/ui/button";
import { CreditBalanceCard } from "@/features/credits/components/credit-balance-card";
import { CreditExplanationCard } from "@/features/credits/components/credit-explanation-card";
import { CreditRulesCard } from "@/features/credits/components/credit-rules-card";
import { createDemoCreditGrant } from "@/features/credits/mock-credit";
import { getCreditBalance } from "@/features/credits/lib/credit-calculations";
import {
  addMockCreditTransaction,
  readCreditTransactions,
  resetMockCreditTransactions,
} from "@/features/credits/lib/credit-storage";
import type { CreditTransaction } from "@/features/credits/types";
import { cn } from "@/lib/utils";

export default function CreditPage() {
  const [transactions, setTransactions] = useState<CreditTransaction[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setTransactions(readCreditTransactions());
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const balance = getCreditBalance(transactions);

  function addDemoCredit() {
    addMockCreditTransaction(createDemoCreditGrant(500));
    setTransactions(readCreditTransactions());
  }

  function resetCredit() {
    resetMockCreditTransactions();
    setTransactions(readCreditTransactions());
  }

  return (
    <MobileShell withBottomNav>
      <MobileHeader title="Crédit IvoGo" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Portefeuille</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Crédit IvoGo
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Utilisez votre crédit pour réduire vos prochaines réservations.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <CreditBalanceCard balance={ready ? balance : 0} />
        </MotionSection>

        <MotionSection delay={0.16}>
          <CreditExplanationCard />
        </MotionSection>

        <MotionSection delay={0.24}>
          <CreditRulesCard />
        </MotionSection>

        <MotionSection delay={0.32}>
          <Link
            href="/credit/history"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            Voir l&apos;historique
          </Link>
        </MotionSection>

        <MotionSection delay={0.4}>
          <section className="rounded-lg border border-dashed border-slate-300 bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-ivogo-black">Démo</p>
            <p className="mt-2 text-sm leading-5 text-slate-500">
              Ces contrôles servent uniquement à tester le prototype local.
            </p>
            <div className="mt-4 grid gap-2">
              {/* Remove this demo control in production. */}
              <Button
                type="button"
                onClick={addDemoCredit}
                size="lg"
                className="h-11 bg-ivogo-green text-white hover:bg-green-600"
              >
                <PlusCircle className="size-4" aria-hidden="true" />
                Ajouter 500 FCFA de crédit test
              </Button>
              {/* Remove this demo control in production. */}
              <Button
                type="button"
                onClick={resetCredit}
                size="lg"
                variant="outline"
                className="h-11 border-slate-200 bg-white"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Réinitialiser le crédit
              </Button>
            </div>
          </section>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
