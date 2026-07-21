import { notFound } from "next/navigation";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { PaymentExplanation } from "@/features/bookings/components/payment-explanation";
import { SeatSelector } from "@/features/bookings/components/seat-selector";
import { TripDetailCard } from "@/features/trips/components/trip-detail-card";
import { findTripById } from "@/features/trips/mock-trips";

type ReservePageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function ReservePage({ params }: ReservePageProps) {
  const { tripId } = await params;
  const trip = findTripById(tripId);

  if (!trip) {
    notFound();
  }

  return (
    <MobileShell>
      <MobileHeader backHref={`/trips/${trip.id}`} title="Reservation" />
      <div className="space-y-5 px-5 pb-8 pt-6">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Etape 1</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Choisir mes places
          </h1>
        </MotionSection>

        <MotionSection delay={0.08}>
          <TripDetailCard trip={trip} />
        </MotionSection>

        <MotionSection delay={0.16}>
          <SeatSelector
            tripId={trip.id}
            availableSeats={trip.availableSeats}
            pricePerSeat={trip.pricePerSeat}
            totalSeats={trip.totalSeats}
          />
        </MotionSection>

        <MotionSection delay={0.24}>
          <PaymentExplanation />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
