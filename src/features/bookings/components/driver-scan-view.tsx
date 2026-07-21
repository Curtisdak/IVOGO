"use client";

import { ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { QrScannerMock } from "@/features/bookings/components/qr-scanner-mock";
import {
  readManagedTrip,
  type ManagedTrip,
} from "@/features/trips/lib/managed-trips";

type DriverScanViewProps = {
  tripId: string;
  bookingId?: string;
};

export function DriverScanView({ tripId, bookingId }: DriverScanViewProps) {
  const [ready, setReady] = useState(false);
  const [trip, setTrip] = useState<ManagedTrip | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setTrip(readManagedTrip(tripId));
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tripId]);

  if (!ready) {
    return (
      <MobileShell>
        <MobileHeader
          backHref={`/driver/trips/${tripId}`}
          title="Scanner QR"
        />
        <div className="px-5 py-8 text-sm text-slate-500">
          Chargement du scanner...
        </div>
      </MobileShell>
    );
  }

  if (!trip) {
    return (
      <MobileShell>
        <MobileHeader
          backHref={`/driver/trips/${tripId}`}
          title="Scanner QR"
        />
        <div className="px-5 py-8">
          <EmptyState
            title="Trajet introuvable"
            description="Impossible d'ouvrir le scanner pour ce trajet."
          />
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell>
      <MobileHeader backHref={`/driver/trips/${tripId}`} title="Scanner QR" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">
            {trip.fromCity} → {trip.toCity}
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Embarquement QR
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Simulez le scan du ticket voyageur. Un QR Code déjà utilisé est
            refusé.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <QrScannerMock tripId={tripId} bookingId={bookingId} />
        </MotionSection>

        <MotionSection delay={0.16}>
          <section className="rounded-lg border border-orange-100 bg-orange-50 p-4">
            <div className="flex gap-3">
              <ShieldCheck className="size-6 shrink-0 text-ivogo-orange" />
              <div className="space-y-2 text-sm leading-5 text-slate-700">
                <p className="font-semibold text-ivogo-black">
                  Validation serveur prévue
                </p>
                <p>
                  Dans la vraie V1, le token sera vérifié côté serveur avec la
                  réservation, le trajet, le conducteur et l&apos;état du QR Code.
                </p>
              </div>
            </div>
          </section>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
