"use client";

import { CheckCircle2, Route, Scale } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { CancellationConfirmationCard } from "@/features/disputes/components/cancellation-confirmation-card";
import { CancellationResponseList } from "@/features/disputes/components/cancellation-response-list";
import { DisputeStatusBadge } from "@/features/disputes/components/dispute-status-badge";
import { ManualReviewCard } from "@/features/disputes/components/manual-review-card";
import { analyzeCancellationResponses } from "@/features/disputes/lib/cancellation-confirmation";
import {
  addCancellationResponse,
  readDisputeByTripId,
} from "@/features/disputes/lib/dispute-storage";
import type {
  CancellationAnswer,
  CancellationResponse,
  Dispute,
} from "@/features/disputes/types";
import {
  readManagedTrip,
  type ManagedTrip,
} from "@/features/trips/lib/managed-trips";

const CURRENT_USER_ID = "user-jean";
const CURRENT_USER_NAME = "Jean Kouassi";

export function DriverCancellationConfirmationView({ tripId }: { tripId: string }) {
  const [ready, setReady] = useState(false);
  const [trip, setTrip] = useState<ManagedTrip | null>(null);
  const [dispute, setDispute] = useState<Dispute | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setTrip(readManagedTrip(tripId));
      setDispute(readDisputeByTripId(tripId));
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tripId]);

  const currentUserAlreadyAnswered = useMemo(
    () =>
      dispute?.responses.some((response) => response.userId === CURRENT_USER_ID) ??
      false,
    [dispute]
  );

  if (!ready) {
    return (
      <MobileShell>
        <MobileHeader backHref="/disputes" title="Confirmer l'annulation" />
        <div className="px-5 py-8 text-sm text-slate-500">Chargement du litige...</div>
      </MobileShell>
    );
  }

  if (!trip || !dispute) {
    return (
      <MobileShell>
        <MobileHeader backHref="/disputes" title="Confirmer l'annulation" />
        <div className="px-5 py-8">
          <EmptyState
            title="Litige introuvable"
            description="Aucune annulation conducteur à confirmer ne correspond à ce trajet."
            Icon={Scale}
          />
        </div>
      </MobileShell>
    );
  }

  const analysis = analyzeCancellationResponses(dispute.responses);
  const needsManualReview = analysis.suggestedStatus === "UNDER_REVIEW";

  function submitResponse(answer: CancellationAnswer, comment?: string) {
    if (!dispute) {
      return;
    }

    const response: CancellationResponse = {
      id: `response-${Date.now().toString(36)}`,
      disputeId: dispute.id,
      tripId,
      userId: CURRENT_USER_ID,
      userName: CURRENT_USER_NAME,
      role: "TRAVELER",
      answer,
      comment,
      createdAt: new Date().toISOString(),
    };

    addCancellationResponse(response);
    setDispute(readDisputeByTripId(tripId));
    setSubmitted(true);
  }

  return (
    <MobileShell>
      <MobileHeader backHref="/disputes" title="Confirmer l'annulation" />
      <div className="space-y-5 px-5 pb-8 pt-5">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Confirmation voyageur</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Confirmer l&apos;annulation
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Le conducteur a annulé ce trajet. Pour éviter les abus, IvoGo demande
            aux voyageurs de confirmer si le trajet a réellement eu lieu.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-ivogo-green">
                <Route className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ivogo-black">
                  {trip.fromCity} → {trip.toCity}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {trip.departureDate} à {trip.departureTime}
                </p>
              </div>
              <DisputeStatusBadge status={dispute.status} />
            </div>
          </section>
        </MotionSection>

        {submitted ? (
          <MotionSection delay={0.12}>
            <section className="rounded-lg border border-green-200 bg-green-50 p-4">
              <div className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ivogo-green" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ivogo-black">Réponse enregistrée</p>
                  <p className="mt-1 text-sm leading-5 text-slate-600">
                    Merci. IvoGo analysera les réponses des voyageurs avant toute
                    décision de Crédit IvoGo.
                  </p>
                </div>
              </div>
            </section>
          </MotionSection>
        ) : null}

        <MotionSection delay={0.16}>
          <CancellationConfirmationCard
            disabled={currentUserAlreadyAnswered || submitted}
            onSubmit={submitResponse}
          />
          {currentUserAlreadyAnswered && !submitted ? (
            <p className="mt-2 text-sm text-slate-500">
              Votre réponse a déjà été enregistrée sur cet appareil.
            </p>
          ) : null}
        </MotionSection>

        <MotionSection delay={0.24}>
          <CancellationResponseList responses={dispute.responses} />
        </MotionSection>

        {needsManualReview ? (
          <MotionSection delay={0.3}>
            <ManualReviewCard />
          </MotionSection>
        ) : null}

        <MotionSection delay={0.36}>
          <section className="rounded-lg bg-slate-100 p-4 text-sm leading-6 text-slate-600">
            <p className="font-semibold text-ivogo-black">Analyse indicative</p>
            <p className="mt-1">{analysis.reason}</p>
            <p className="mt-2">
              Même si un Crédit IvoGo est suggéré, l&apos;approbation finale sera faite
              par IvoGo et les administrateurs en production.
            </p>
          </section>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
