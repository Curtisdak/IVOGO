"use client";

import Link from "next/link";
import { CheckCircle2, Flag, MessageCircle, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { BoardingProgress } from "@/features/bookings/components/boarding-progress";
import { PassengerCard } from "@/features/bookings/components/passenger-card";
import { getTripCompletedAt } from "@/features/bookings/lib/boarding-storage";
import { getPassengersWithStoredStatuses } from "@/features/bookings/mock-passengers";
import type { MockPassengerReservation } from "@/features/bookings/mock-passengers";
import { ChatAvailabilityCard } from "@/features/trips/components/chat-availability-card";
import { DriverTripDetail } from "@/features/trips/components/driver-trip-detail";
import { TripStatusCard } from "@/features/trips/components/trip-status-card";
import {
  readManagedTrip,
  type ManagedTrip,
} from "@/features/trips/lib/managed-trips";
import { cn } from "@/lib/utils";

type DriverCompletedTripViewProps = {
  tripId: string;
};

export function DriverCompletedTripView({
  tripId,
}: DriverCompletedTripViewProps) {
  const [ready, setReady] = useState(false);
  const [trip, setTrip] = useState<ManagedTrip | null>(null);
  const [passengers, setPassengers] = useState<MockPassengerReservation[]>([]);
  const [completedAt, setCompletedAt] = useState<string | undefined>();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setTrip(readManagedTrip(tripId));
      setPassengers(getPassengersWithStoredStatuses(tripId));
      setCompletedAt(getTripCompletedAt(tripId));
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tripId]);

  if (!ready) {
    return (
      <MobileShell>
        <MobileHeader
          backHref={`/driver/trips/${tripId}`}
          title="Trajet terminé"
        />
        <div className="px-5 py-8 text-sm text-slate-500">
          Chargement du récapitulatif...
        </div>
      </MobileShell>
    );
  }

  if (!trip) {
    return (
      <MobileShell>
        <MobileHeader
          backHref={`/driver/trips/${tripId}`}
          title="Trajet terminé"
        />
        <div className="px-5 py-8">
          <EmptyState
            title="Trajet introuvable"
            description="Impossible de charger le récapitulatif."
          />
        </div>
      </MobileShell>
    );
  }

  const completedPassengers = passengers.filter(
    (passenger) =>
      passenger.bookingStatus === "COMPLETED" ||
      passenger.bookingStatus === "BOARDED"
  );

  return (
    <MobileShell>
      <MobileHeader
        backHref={`/driver/trips/${tripId}`}
        title="Trajet terminé"
      />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <section className="rounded-lg bg-ivogo-black p-5 text-white">
            <div className="flex size-12 items-center justify-center rounded-lg bg-ivogo-green">
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </div>
            <h1 className="mt-5 text-3xl font-semibold leading-9">
              Trajet terminé
            </h1>
            <p className="mt-3 text-sm leading-6 text-white/72">
              {completedAt
                ? `Fin enregistrée le ${formatCompletedAt(completedAt)}.`
                : "Fin enregistrée pour ce trajet de démonstration."}
            </p>
          </section>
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
          <ChatAvailabilityCard />
        </MotionSection>

        <MotionSection delay={0.32}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <MessageCircle className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-ivogo-black">
                  Avis et litiges
                </p>
                <p className="mt-1 text-sm leading-5 text-slate-500">
                  Les avis, signalements et litiges seront connectés plus tard.
                  Pour V1, les annulations conducteur restent vérifiées avant
                  tout Crédit IvoGo.
                </p>
              </div>
            </div>
          </section>
        </MotionSection>

        <MotionSection delay={0.38} className="space-y-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-ivogo-black">
            <Star
              className="size-4 fill-ivogo-orange text-ivogo-orange"
              aria-hidden="true"
            />
            Passagers du trajet
          </p>
          {completedPassengers.length === 0 ? (
            <EmptyState
              title="Aucun passager complété"
              description="Les passagers apparaîtront ici après embarquement."
            />
          ) : (
            <div className="grid gap-3">
              {completedPassengers.map((passenger) => (
                <PassengerCard
                  key={passenger.bookingId}
                  tripId={tripId}
                  passenger={passenger}
                />
              ))}
            </div>
          )}
        </MotionSection>

        <MotionSection delay={0.46} className="grid gap-2">
          <Link
            href={`/reviews/rate-passengers/${tripId}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            <Star className="size-5" aria-hidden="true" />
            Noter les passagers
          </Link>
          <Link
            href={`/messages/${tripId}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-lg bg-ivogo-green text-base font-semibold text-white hover:bg-green-600"
            )}
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Voir le chat
          </Link>
          <Link
            href={`/reports/new?source=completed-trip&tripId=${tripId}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 rounded-lg border-slate-200 bg-white text-base font-semibold"
            )}
          >
            <Flag className="size-5" aria-hidden="true" />
            Signaler un problème après le trajet
          </Link>
          <Link
            href="/driver/trips"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            Retour à mes trajets
          </Link>
          <Link
            href="/driver/trips/new"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 rounded-lg border-slate-200 bg-white text-base font-semibold"
            )}
          >
            Publier un autre trajet
          </Link>
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function formatCompletedAt(value: string) {
  return new Intl.DateTimeFormat("fr-CI", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
