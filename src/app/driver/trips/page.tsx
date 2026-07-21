"use client";

import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { DriverTripCard } from "@/features/trips/components/driver-trip-card";
import { getMockPassengersForTrip } from "@/features/bookings/mock-passengers";
import { mockTripToManagedTrip } from "@/features/trips/lib/managed-trips";
import type { ManagedTrip } from "@/features/trips/lib/managed-trips";
import { readDriverTrips } from "@/features/trips/lib/trip-storage";
import type { DriverPublishedTrip } from "@/features/trips/lib/trip-storage";
import { mockTrips } from "@/features/trips/mock-trips";
import { cn } from "@/lib/utils";

export default function DriverTripsPage() {
  const [trips, setTrips] = useState<DriverPublishedTrip[]>([]);
  const [demoTrips, setDemoTrips] = useState<ManagedTrip[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setTrips(readDriverTrips());
      setDemoTrips(mockTrips.map((trip) => mockTripToManagedTrip(trip)));
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <MobileShell>
      <MobileHeader backHref="/driver/dashboard" title="Mes trajets" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Conducteur</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Mes trajets
          </h1>
        </MotionSection>

        <MotionSection delay={0.08}>
          {trips.length === 0 ? (
            <div className="space-y-4">
              <EmptyState
                title="Aucun trajet publié"
                description="Créez votre première annonce pour recevoir des réservations."
              />
              <Link
                href="/driver/trips/new"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
                )}
              >
                Publier mon premier trajet
              </Link>
            </div>
          ) : (
            <div className="grid gap-3">
              {trips.map((trip) => (
                <DriverTripCard
                  key={trip.id}
                  trip={trip}
                  href={`/driver/trips/${trip.id}`}
                />
              ))}
            </div>
          )}
        </MotionSection>

        {trips.length > 0 ? (
          <MotionSection delay={0.16}>
            <Link
              href="/driver/trips/new"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
              )}
            >
              <PlusCircle className="size-5" aria-hidden="true" />
              Publier un nouveau trajet
            </Link>
          </MotionSection>
        ) : null}

        <MotionSection delay={0.24} className="space-y-3">
          <div>
            <p className="text-base font-semibold text-ivogo-black">
              Trajets de démonstration
            </p>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              Utilisez ces trajets pour tester la liste passagers, le scan QR et
              le suivi d&apos;embarquement.
            </p>
          </div>
          <div className="grid gap-3">
            {demoTrips.map((trip) => (
              <DriverTripCard
                key={trip.id}
                trip={trip}
                href={`/driver/trips/${trip.id}`}
                reservationsCount={getMockPassengersForTrip(trip.id).length}
              />
            ))}
          </div>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
