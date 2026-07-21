"use client";

import { Ban, CheckCircle2, Flag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DriverCancellationWarning } from "@/features/disputes/components/driver-cancellation-warning";
import { addDispute } from "@/features/disputes/lib/dispute-storage";
import type { Dispute } from "@/features/disputes/types";
import {
  updateBoardingTripStatus,
} from "@/features/bookings/lib/boarding-storage";
import { getPassengersWithStoredStatuses } from "@/features/bookings/mock-passengers";
import { DriverTripDetail } from "@/features/trips/components/driver-trip-detail";
import {
  readManagedTrip,
  type ManagedTrip,
} from "@/features/trips/lib/managed-trips";
import { updateStoredDriverTripStatus } from "@/features/trips/lib/trip-storage";

export function DriverTripCancellationView({ tripId }: { tripId: string }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [trip, setTrip] = useState<ManagedTrip | null>(null);
  const [hasBoardedPassengers, setHasBoardedPassengers] = useState(false);
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const nextTrip = readManagedTrip(tripId);
      const passengers = getPassengersWithStoredStatuses(tripId);
      setTrip(nextTrip);
      setHasBoardedPassengers(
        passengers.some(
          (passenger) =>
            passenger.bookingStatus === "BOARDED" ||
            passenger.bookingStatus === "COMPLETED"
        )
      );
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tripId]);

  if (!ready) {
    return (
      <MobileShell>
        <MobileHeader backHref={`/driver/trips/${tripId}`} title="Annuler le trajet" />
        <div className="px-5 py-8 text-sm text-slate-500">Vérification du trajet...</div>
      </MobileShell>
    );
  }

  if (!trip) {
    return (
      <MobileShell>
        <MobileHeader backHref="/driver/trips" title="Annuler le trajet" />
        <div className="px-5 py-8">
          <EmptyState
            title="Trajet introuvable"
            description="Impossible de vérifier ce trajet avant son annulation."
            Icon={Ban}
          />
        </div>
      </MobileShell>
    );
  }

  const statusBlocksCancellation = ["BOARDING", "STARTED", "COMPLETED"].includes(
    trip.status
  );
  const alreadyCancelled = trip.status === "CANCELLED";
  const cancellationBlocked = hasBoardedPassengers || statusBlocksCancellation;

  function cancelTrip() {
    if (cancellationBlocked || alreadyCancelled) {
      return;
    }

    if (!reason) {
      setError("Choisissez la raison de l'annulation.");
      return;
    }

    if (!confirmed) {
      setError("Confirmez que vous comprenez la procédure de vérification.");
      return;
    }

    const now = new Date().toISOString();
    const dispute: Dispute = {
      id: `dispute-${Date.now().toString(36)}`,
      tripId,
      openedByUserId: "driver-current",
      openedByName: "Conducteur IvoGo",
      type: "DRIVER_CANCELLATION",
      status: "PENDING_CONFIRMATION",
      responses: [],
      createdAt: now,
      updatedAt: now,
    };

    addDispute(dispute);
    updateBoardingTripStatus(tripId, "CANCELLED");
    updateStoredDriverTripStatus(tripId, "CANCELLED");
    router.push("/disputes");
  }

  return (
    <MobileShell>
      <MobileHeader backHref={`/driver/trips/${tripId}`} title="Annuler le trajet" />
      <div className="space-y-5 px-5 pb-8 pt-5">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Conducteur</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Annuler le trajet
          </h1>
        </MotionSection>

        <MotionSection delay={0.08}>
          <DriverTripDetail trip={trip} />
        </MotionSection>

        <MotionSection delay={0.16}>
          <DriverCancellationWarning blocked={cancellationBlocked} />
        </MotionSection>

        {alreadyCancelled ? (
          <MotionSection delay={0.24}>
            <section className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <CheckCircle2 className="size-5 shrink-0 text-ivogo-green" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ivogo-black">Trajet déjà annulé</p>
                <p className="mt-1 text-sm leading-5 text-slate-500">
                  Les confirmations voyageurs sont suivies dans les litiges.
                </p>
              </div>
            </section>
          </MotionSection>
        ) : cancellationBlocked ? (
          <MotionSection delay={0.24}>
            <section className="rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="font-semibold text-red-700">
                Annulation impossible après embarquement.
              </p>
              <p className="mt-2 text-sm leading-5 text-slate-600">
                Signalez plutôt un incident. Aucun crédit automatique ne peut être
                généré après le premier scan QR.
              </p>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => router.push(`/reports/new?source=trip&tripId=${tripId}`)}
                className="mt-4 w-full"
              >
                <Flag className="size-5" aria-hidden="true" />
                Signaler un incident
              </Button>
            </section>
          </MotionSection>
        ) : (
          <MotionSection delay={0.24}>
            <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="space-y-2">
                <Label htmlFor="cancellationReason">Raison de l&apos;annulation</Label>
                <select
                  id="cancellationReason"
                  value={reason}
                  onChange={(event) => {
                    setReason(event.target.value);
                    setError(null);
                  }}
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-ivogo-green focus:ring-2 focus:ring-green-100"
                >
                  <option value="">Choisir une raison</option>
                  <option value="VEHICLE_PROBLEM">Problème avec le véhicule</option>
                  <option value="HEALTH_PROBLEM">Problème de santé</option>
                  <option value="UNAVAILABLE">Indisponibilité imprévue</option>
                  <option value="OTHER">Autre raison</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="travelerMessage">Message aux voyageurs (optionnel)</Label>
                <Textarea
                  id="travelerMessage"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={500}
                  className="min-h-24"
                  placeholder="Expliquez brièvement la situation."
                />
              </div>
              <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-slate-50 p-3 text-sm leading-5 text-slate-700">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(event) => {
                    setConfirmed(event.target.checked);
                    setError(null);
                  }}
                  className="mt-0.5 size-4 accent-green-600"
                />
                <span>
                  Je comprends que les voyageurs devront confirmer que le trajet
                  n&apos;a pas eu lieu.
                </span>
              </label>
              {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
              <Button
                type="button"
                size="lg"
                onClick={cancelTrip}
                className="w-full bg-red-600 text-white hover:bg-red-700"
              >
                <Ban className="size-5" aria-hidden="true" />
                Confirmer l&apos;annulation
              </Button>
            </section>
          </MotionSection>
        )}

        <MotionSection delay={0.32}>
          <p className="rounded-lg bg-slate-100 p-4 text-sm leading-6 text-slate-600">
            Le prix du trajet est payé directement au conducteur au point de départ.
            Seuls les frais de réservation peuvent faire l&apos;objet d&apos;un Crédit IvoGo
            après vérification.
          </p>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
