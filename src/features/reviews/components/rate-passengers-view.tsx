"use client";

import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { getStoredTripStatus } from "@/features/bookings/lib/boarding-storage";
import {
  getPassengersWithStoredStatuses,
  type MockPassengerReservation,
} from "@/features/bookings/mock-passengers";
import { PassengerReviewCard } from "@/features/reviews/components/passenger-review-card";
import { addReview, readReviews } from "@/features/reviews/lib/review-storage";
import type { Review } from "@/features/reviews/types";
import {
  readManagedTrip,
  type ManagedTrip,
} from "@/features/trips/lib/managed-trips";

type RatePassengersViewProps = {
  tripId: string;
};

export function RatePassengersView({ tripId }: RatePassengersViewProps) {
  const [ready, setReady] = useState(false);
  const [trip, setTrip] = useState<ManagedTrip | null>(null);
  const [passengers, setPassengers] = useState<MockPassengerReservation[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [tripStatus, setTripStatus] = useState("PUBLISHED");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const nextTrip = readManagedTrip(tripId);
      const nextTripStatus = getStoredTripStatus(
        tripId,
        tripId === "abj-bke-001" ? "COMPLETED" : nextTrip?.status ?? "PUBLISHED"
      );

      setTrip(nextTrip);
      setPassengers(getDemoPassengers(tripId, nextTripStatus));
      setReviews(readReviews());
      setTripStatus(nextTripStatus);
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tripId]);

  function submitPassengerReview(review: Review) {
    addReview(review);
    setReviews(readReviews());
  }

  if (!ready) {
    return (
      <MobileShell>
        <MobileHeader
          backHref={`/driver/trips/${tripId}/completed`}
          title="Avis"
        />
        <div className="px-5 py-8 text-sm text-slate-500">
          Chargement des passagers...
        </div>
      </MobileShell>
    );
  }

  if (!trip) {
    return (
      <MobileShell>
        <MobileHeader
          backHref={`/driver/trips/${tripId}/completed`}
          title="Avis"
        />
        <div className="px-5 py-8">
          <EmptyState
            title="Trajet introuvable"
            description="Impossible de charger les passagers à noter."
          />
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell>
      <MobileHeader
        backHref={`/driver/trips/${tripId}/completed`}
        title="Noter les passagers"
      />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">
            {trip.fromCity} → {trip.toCity}
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Noter les passagers
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Les avis aident à construire une communauté de confiance.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="font-semibold text-ivogo-black">Statut du trajet</p>
            <p className="mt-1 text-sm text-slate-500">
              {tripStatus === "COMPLETED"
                ? "Trajet terminé, avis disponibles pour les passagers embarqués."
                : "Vous pourrez noter après la fin du trajet."}
            </p>
          </section>
        </MotionSection>

        <MotionSection delay={0.16}>
          {passengers.length === 0 ? (
            <EmptyState
              title="Aucun passager"
              description="Aucun passager de démonstration n'est lié à ce trajet."
            />
          ) : (
            <div className="grid gap-3">
              {passengers.map((passenger) => (
                <PassengerReviewCard
                  key={passenger.bookingId}
                  tripId={tripId}
                  tripStatus={tripStatus}
                  driverId="driver-demo-current"
                  driverName="Conducteur"
                  passenger={passenger}
                  existingReviews={reviews}
                  onSubmit={submitPassengerReview}
                />
              ))}
            </div>
          )}
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function getDemoPassengers(tripId: string, tripStatus: string) {
  const passengers = getPassengersWithStoredStatuses(tripId);

  if (tripId === "abj-bke-001" && tripStatus === "COMPLETED") {
    return passengers.map((passenger) => ({
      ...passenger,
      bookingStatus:
        passenger.bookingStatus === "CONFIRMED"
          ? "COMPLETED"
          : passenger.bookingStatus,
    }));
  }

  return passengers;
}
