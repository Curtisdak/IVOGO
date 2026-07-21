"use client";

import { Scale } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { DisputeCard } from "@/features/disputes/components/dispute-card";
import { readDisputes } from "@/features/disputes/lib/dispute-storage";
import type { Dispute } from "@/features/disputes/types";

export function DisputesOverviewView() {
  const [ready, setReady] = useState(false);
  const [disputes, setDisputes] = useState<Dispute[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDisputes(readDisputes());
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <MobileShell>
      <MobileHeader backHref="/reports" title="Litiges" />
      <div className="space-y-5 px-5 pb-8 pt-5">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Vérification</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Litiges
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Suivez les cas qui nécessitent une vérification.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <section className="rounded-lg border border-green-100 bg-green-50 p-4 text-sm leading-6 text-slate-700">
            IvoGo ne rembourse pas automatiquement après une annulation. Le Crédit
            IvoGo est accordé seulement après vérification.
          </section>
        </MotionSection>

        <MotionSection delay={0.16}>
          {!ready ? (
            <div className="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-500">
              Chargement des litiges...
            </div>
          ) : disputes.length === 0 ? (
            <EmptyState
              title="Aucun litige pour le moment"
              description="Les dossiers nécessitant une confirmation apparaîtront ici."
              Icon={Scale}
            />
          ) : (
            <div className="grid gap-3">
              {disputes.map((dispute) => (
                <DisputeCard key={dispute.id} dispute={dispute} />
              ))}
            </div>
          )}
        </MotionSection>
      </div>
    </MobileShell>
  );
}
