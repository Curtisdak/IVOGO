import { notFound } from "next/navigation";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { MockPaymentCard } from "@/features/bookings/components/mock-payment-card";
import { parseSeatCount } from "@/features/bookings/lib/reservation-params";
import { parseCreditUsedParam } from "@/features/credits/lib/credit-calculations";
import { TripDetailCard } from "@/features/trips/components/trip-detail-card";
import { findTripById } from "@/features/trips/mock-trips";

type PaymentPageProps = {
  params: Promise<{
    tripId: string;
  }>;
  searchParams: Promise<{
    seats?: string | string[];
    creditUsed?: string | string[];
  }>;
};

export default async function PaymentPage({
  params,
  searchParams,
}: PaymentPageProps) {
  const { tripId } = await params;
  const trip = findTripById(tripId);

  if (!trip) {
    notFound();
  }

  const { seats: seatsParam, creditUsed: creditUsedParam } = await searchParams;
  const seats = parseSeatCount(seatsParam, trip.availableSeats);
  const creditUsed = parseCreditUsedParam(creditUsedParam);

  return (
    <MobileShell>
      <MobileHeader
        backHref={`/trips/${trip.id}/reserve/summary?seats=${seats}`}
        title="Paiement"
      />
      <div className="space-y-5 px-5 pb-8 pt-6">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Etape 3</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Finaliser la reservation
          </h1>
        </MotionSection>

        <MotionSection delay={0.08}>
          <TripDetailCard trip={trip} />
        </MotionSection>

        <MotionSection delay={0.16}>
          <MockPaymentCard
            tripId={trip.id}
            seats={seats}
            pricePerSeat={trip.pricePerSeat}
            requestedCreditUsed={creditUsed}
            routeLabel={`${trip.fromCity} -> ${trip.toCity}`}
          />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
