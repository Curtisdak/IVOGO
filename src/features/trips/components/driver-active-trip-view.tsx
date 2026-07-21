"use client";

import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { BoardingProgress } from "@/features/bookings/components/boarding-progress";
import { PassengerCard } from "@/features/bookings/components/passenger-card";
import { getPassengersWithStoredStatuses } from "@/features/bookings/mock-passengers";
import type { MockPassengerReservation } from "@/features/bookings/mock-passengers";
import { DriverTripDetail } from "@/features/trips/components/driver-trip-detail";
import { TripActionPanel } from "@/features/trips/components/trip-action-panel";
import { TripStatusCard } from "@/features/trips/components/trip-status-card";
import {
  readManagedTrip,
  type ManagedTrip,
} from "@/features/trips/lib/managed-trips";

type DriverActiveTripViewProps = {
  tripId: string;
};

export function DriverActiveTripView({ tripId }: DriverActiveTripViewProps) {
  const [ready, setReady] = useState(false);
  const [trip, setTrip] = useState<ManagedTrip | null>(null);
  const [passengers, setPassengers] = useState<MockPassengerReservation[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setTrip(readManagedTrip(tripId));
      setPassengers(getPassengersWithStoredStatuses(tripId));
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tripId]);

  if (!ready) {
    return (
      <MobileShell>
        <MobileHeader
          backHref={`/driver/trips/${tripId}`}
          title="Trajet en cours"
        />
        <div className="px-5 py-8 text-sm text-slate-500">
          Chargement du trajet...
        </div>
      </MobileShell>
    );
  }

  if (!trip) {
    return (
      <MobileShell>
        <MobileHeader
          backHref={`/driver/trips/${tripId}`}
          title="Trajet en cours"
        />
        <div className="px-5 py-8">
          <EmptyState
            title="Trajet introuvable"
            description="Impossible de charger ce trajet en cours."
          />
        </div>
      </MobileShell>
    );
  }

  const boardedPassengers = passengers.filter(
    (passenger) =>
      passenger.bookingStatus === "BOARDED" ||
      passenger.bookingStatus === "COMPLETED"
  );

  return (
    <MobileShell>
      <MobileHeader
        backHref={`/driver/trips/${tripId}`}
        title="Trajet en cours"
      />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">En route</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Trajet démarré
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Une fois arrivé, marquez le trajet comme terminé pour ouvrir la
            fenêtre de chat post-trajet de 24 heures.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <DriverTripDetail trip={trip} />
        </MotionSection>

        <MotionSection delay={0.14}>
          <TripStatusCard status={trip.status} />
        </MotionSection>

        <MotionSection delay={0.2}>
          <BoardingProgress passengers={passengers} />
        </MotionSection>

        <MotionSection delay={0.26}>
          <TripActionPanel
            tripId={tripId}
            status={trip.status}
            passengers={passengers}
          />
        </MotionSection>

        <MotionSection delay={0.32} className="space-y-3">
          <p className="text-sm font-semibold text-ivogo-black">
            Passagers embarqués
          </p>
          {boardedPassengers.length === 0 ? (
            <EmptyState
              title="Aucun passager embarqué"
              description="Scannez au moins un QR Code depuis la page du trajet avant le départ."
            />
          ) : (
            <div className="grid gap-3">
              {boardedPassengers.map((passenger) => (
                <PassengerCard
                  key={passenger.bookingId}
                  tripId={tripId}
                  passenger={passenger}
                />
              ))}
            </div>
          )}
        </MotionSection>
      </div>
    </MobileShell>
  );
}
