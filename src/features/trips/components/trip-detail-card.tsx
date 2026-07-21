import { Clock, CalendarDays } from "lucide-react";

import { PricePill } from "@/components/shared/price-pill";
import { SeatBadge } from "@/components/shared/seat-badge";
import { formatPrice, type MockTrip } from "@/features/trips/mock-trips";

type TripDetailCardProps = {
  trip: MockTrip;
};

export function TripDetailCard({ trip }: TripDetailCardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold leading-8 text-ivogo-black">
            {trip.fromCity} → {trip.toCity}
          </h1>
          <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="size-4" aria-hidden="true" />
              {trip.departureDate} à {trip.departureTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-4" aria-hidden="true" />
              {trip.estimatedDuration}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <PricePill price={formatPrice(trip.pricePerSeat)} />
        <SeatBadge
          availableSeats={trip.availableSeats}
          totalSeats={trip.totalSeats}
        />
      </div>
    </section>
  );
}
