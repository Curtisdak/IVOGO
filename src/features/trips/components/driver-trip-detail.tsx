import { CalendarDays, MapPin } from "lucide-react";

import { PricePill } from "@/components/shared/price-pill";
import { SeatBadge } from "@/components/shared/seat-badge";
import { formatFCFA } from "@/features/bookings/lib/fees";
import type { ManagedTrip } from "@/features/trips/lib/managed-trips";

type DriverTripDetailProps = {
  trip: ManagedTrip;
};

export function DriverTripDetail({ trip }: DriverTripDetailProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Route</p>
      <h1 className="mt-1 text-2xl font-semibold leading-8 text-ivogo-black">
        {trip.fromCity} → {trip.toCity}
      </h1>
      <div className="mt-4 grid gap-3 text-sm">
        <div className="flex gap-2 text-slate-500">
          <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
          <span>
            {trip.departureDate} à {trip.departureTime}
          </span>
        </div>
        <div className="flex gap-2 text-slate-500">
          <MapPin className="size-4 shrink-0 text-ivogo-orange" aria-hidden="true" />
          <span>{trip.departureArea}</span>
        </div>
        <div className="flex gap-2 text-slate-500">
          <MapPin className="size-4 shrink-0 text-ivogo-green" aria-hidden="true" />
          <span>{trip.arrivalArea}</span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <PricePill price={formatFCFA(trip.pricePerSeat)} />
        <SeatBadge availableSeats={trip.availableSeats} />
      </div>
    </section>
  );
}
