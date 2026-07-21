"use client";

import Link from "next/link";
import { QrCode, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { BoardingProgress } from "@/features/bookings/components/boarding-progress";
import { PassengerCard } from "@/features/bookings/components/passenger-card";
import { getPassengersWithStoredStatuses } from "@/features/bookings/mock-passengers";
import type { MockPassengerReservation } from "@/features/bookings/mock-passengers";
import {
  readManagedTrip,
  type ManagedTrip,
} from "@/features/trips/lib/managed-trips";
import { cn } from "@/lib/utils";

type DriverPassengersViewProps = {
  tripId: string;
};

export function DriverPassengersView({ tripId }: DriverPassengersViewProps) {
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
          title="Passagers"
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
          backHref={`/driver/trips/${tripId}`}
          title="Passagers"
        />
        <div className="px-5 py-8">
          <EmptyState
            title="Trajet introuvable"
            description="Impossible de charger les passagers de ce trajet."
          />
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell>
      <MobileHeader
        backHref={`/driver/trips/${tripId}`}
        title="Passagers"
        action={
          <Link
            href={`/driver/trips/${tripId}/scan`}
            aria-label="Scanner un QR Code"
            className="flex size-9 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black"
          >
            <QrCode className="size-5" aria-hidden="true" />
          </Link>
        }
      />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">
            {trip.fromCity} → {trip.toCity}
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Liste des passagers
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Confirmez l&apos;embarquement uniquement après scan du QR Code.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <BoardingProgress passengers={passengers} />
        </MotionSection>

        <MotionSection delay={0.16}>
          {passengers.length === 0 ? (
            <EmptyState
              title="Aucun passager confirmé"
              description="Les trajets publiés localement n'ont pas encore de réservations simulées."
              Icon={Users}
            />
          ) : (
            <div className="grid gap-3">
              {passengers.map((passenger) => (
                <PassengerCard
                  key={passenger.bookingId}
                  tripId={tripId}
                  passenger={passenger}
                />
              ))}
            </div>
          )}
        </MotionSection>

        <MotionSection delay={0.24}>
          <Link
            href={`/driver/trips/${tripId}/scan`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            <QrCode className="size-5" aria-hidden="true" />
            Scanner un QR Code
          </Link>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
