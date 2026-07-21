"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Ban,
  Flag,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { BoardingProgress } from "@/features/bookings/components/boarding-progress";
import { getPassengersWithStoredStatuses } from "@/features/bookings/mock-passengers";
import type { MockPassengerReservation } from "@/features/bookings/mock-passengers";
import { ChatAvailabilityCard } from "@/features/trips/components/chat-availability-card";
import { DriverTripDetail } from "@/features/trips/components/driver-trip-detail";
import { TripActionPanel } from "@/features/trips/components/trip-action-panel";
import { TripStatusCard } from "@/features/trips/components/trip-status-card";
import {
  readManagedTrip,
  type ManagedTrip,
} from "@/features/trips/lib/managed-trips";
import { cn } from "@/lib/utils";

type DriverTripManagementViewProps = {
  tripId: string;
};

export function DriverTripManagementView({
  tripId,
}: DriverTripManagementViewProps) {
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
        <MobileHeader backHref="/driver/trips" title="Gestion trajet" />
        <div className="px-5 py-8 text-sm text-slate-500">
          Chargement du trajet...
        </div>
      </MobileShell>
    );
  }

  if (!trip) {
    return (
      <MobileShell>
        <MobileHeader backHref="/driver/trips" title="Gestion trajet" />
        <div className="px-5 py-8">
          <EmptyState
            title="Trajet introuvable"
            description="Ce trajet n'existe pas dans les données de démonstration ou dans vos trajets publiés."
          />
        </div>
      </MobileShell>
    );
  }

  const boardedCount = passengers.filter(
    (passenger) =>
      passenger.bookingStatus === "BOARDED" ||
      passenger.bookingStatus === "COMPLETED"
  ).length;

  return (
    <MobileShell>
      <MobileHeader backHref="/driver/trips" title="Gestion trajet" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Conducteur</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Gérer le trajet
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Suivez les réservations, scannez les QR Codes et terminez le trajet
            depuis cet écran.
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

        <MotionSection delay={0.26} className="grid grid-cols-2 gap-3">
          <Link
            href={`/driver/trips/${tripId}/passengers`}
            className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
              <Users className="size-5" aria-hidden="true" />
            </div>
            <p className="mt-4 font-semibold text-ivogo-black">Passagers</p>
            <p className="mt-1 text-sm text-slate-500">
              {passengers.length} confirmé{passengers.length > 1 ? "s" : ""}
            </p>
          </Link>
          <Link
            href={`/driver/trips/${tripId}/scan`}
            className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-ivogo-green text-white">
              <QrCode className="size-5" aria-hidden="true" />
            </div>
            <p className="mt-4 font-semibold text-ivogo-black">Scanner QR</p>
            <p className="mt-1 text-sm text-slate-500">
              {boardedCount} embarqué{boardedCount > 1 ? "s" : ""}
            </p>
          </Link>
        </MotionSection>

        {trip.status === "STARTED" ? (
          <MotionSection delay={0.32}>
            <Link
              href={`/driver/trips/${tripId}/active`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 w-full rounded-lg bg-ivogo-black text-white hover:bg-slate-900"
              )}
            >
              Ouvrir le trajet en cours
            </Link>
          </MotionSection>
        ) : null}

        {trip.status === "COMPLETED" ? (
          <MotionSection delay={0.32}>
            <Link
              href={`/driver/trips/${tripId}/completed`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 w-full rounded-lg bg-ivogo-green text-white hover:bg-green-600"
              )}
            >
              Voir le récapitulatif
            </Link>
          </MotionSection>
        ) : null}

        <MotionSection delay={0.38}>
          <TripActionPanel
            tripId={tripId}
            status={trip.status}
            passengers={passengers}
          />
        </MotionSection>

        <MotionSection delay={0.44}>
          <section className="rounded-lg border border-orange-100 bg-orange-50 p-4">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </div>
              <div className="space-y-2 text-sm leading-5 text-slate-700">
                <p className="font-semibold text-ivogo-black">
                  Règles anti-fraude V1
                </p>
                <p>
                  Le QR Code confirme seulement l&apos;embarquement. Le voyageur a
                  déjà payé les frais de réservation à IvoGo et paie le prix du
                  trajet directement au conducteur au départ.
                </p>
                <p>
                  Après le premier scan, l&apos;annulation conducteur ne peut plus
                  générer automatiquement un Crédit IvoGo.
                </p>
              </div>
            </div>
          </section>
        </MotionSection>

        <MotionSection delay={0.5}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <MessageCircle className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-ivogo-black">
                  Chat de groupe
                </p>
                <p className="mt-1 text-sm leading-5 text-slate-500">
                  Le chat est disponible pour les passagers confirmés. Après la
                  fin du trajet, il reste ouvert pendant 24 heures.
                </p>
              </div>
            </div>
          </section>
        </MotionSection>

        <MotionSection delay={0.53} className="grid gap-2">
          <Link
            href={`/reports/new?source=trip&tripId=${tripId}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 w-full rounded-lg border-slate-200 bg-white"
            )}
          >
            <Flag className="size-5" aria-hidden="true" />
            Signaler un problème
          </Link>
          {trip.status !== "COMPLETED" && trip.status !== "CANCELLED" ? (
            <>
              {boardedCount > 0 ? (
                <p className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm leading-5 text-red-700">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Des passagers ont déjà embarqué. L&apos;annulation ne peut pas créer
                  de crédit automatique.
                </p>
              ) : null}
              <Link
                href={`/driver/trips/${tripId}/cancel`}
                className={cn(
                  buttonVariants({ variant: "destructive", size: "lg" }),
                  "h-12 w-full rounded-lg"
                )}
              >
                <Ban className="size-5" aria-hidden="true" />
                Annuler le trajet
              </Link>
            </>
          ) : null}
        </MotionSection>

        <MotionSection delay={0.56}>
          <Link
            href={`/messages/${tripId}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-green text-base font-semibold text-white hover:bg-green-600"
            )}
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Ouvrir le chat du trajet
          </Link>
        </MotionSection>

        <MotionSection delay={0.62}>
          <ChatAvailabilityCard />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
