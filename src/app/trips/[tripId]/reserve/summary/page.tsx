import { AlertTriangle } from "lucide-react";
import { notFound } from "next/navigation";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { PaymentExplanation } from "@/features/bookings/components/payment-explanation";
import { ReservationSummaryCard } from "@/features/bookings/components/reservation-summary-card";
import { calculateReservationFeeTotal } from "@/features/bookings/lib/fees";
import { parseSeatCount } from "@/features/bookings/lib/reservation-params";
import { ApplyCreditCard } from "@/features/credits/components/apply-credit-card";
import { findTripById } from "@/features/trips/mock-trips";

type ReservationSummaryPageProps = {
  params: Promise<{
    tripId: string;
  }>;
  searchParams: Promise<{
    seats?: string | string[];
  }>;
};

export default async function ReservationSummaryPage({
  params,
  searchParams,
}: ReservationSummaryPageProps) {
  const { tripId } = await params;
  const trip = findTripById(tripId);

  if (!trip) {
    notFound();
  }

  const { seats: seatsParam } = await searchParams;
  const seats = parseSeatCount(seatsParam, trip.availableSeats);
  const reservationFeeTotal = calculateReservationFeeTotal({
    pricePerSeat: trip.pricePerSeat,
    seats,
  });

  return (
    <MobileShell>
      <MobileHeader
        backHref={`/trips/${trip.id}/reserve`}
        title="Résumé"
      />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">
            Réservation
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Résumé de réservation
          </h1>
        </MotionSection>

        <MotionSection delay={0.08}>
          <ReservationSummaryCard trip={trip} seats={seats} />
        </MotionSection>

        <MotionSection delay={0.16}>
          <ApplyCreditCard
            tripId={trip.id}
            seats={seats}
            reservationFeeTotal={reservationFeeTotal}
          />
        </MotionSection>

        <MotionSection delay={0.24}>
          <PaymentExplanation />
        </MotionSection>

        <MotionSection delay={0.32}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                <AlertTriangle className="size-5" aria-hidden="true" />
              </div>
              <div className="space-y-2 text-sm leading-5 text-slate-600">
                <p>
                  Si vous annulez, les frais de réservation ne sont pas
                  remboursés.
                </p>
                <p>
                  Si le conducteur annule et que le trajet n&apos;a pas eu lieu,
                  vous pourrez recevoir un Crédit IvoGo après vérification.
                </p>
              </div>
            </div>
          </section>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
