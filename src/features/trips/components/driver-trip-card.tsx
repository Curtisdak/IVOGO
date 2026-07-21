import Link from "next/link";
import { CalendarDays } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { PricePill } from "@/components/shared/price-pill";
import { SeatBadge } from "@/components/shared/seat-badge";
import { formatFCFA } from "@/features/bookings/lib/fees";
import type { TripStatus } from "@/features/trips/types";

type DriverTripCardTrip = {
  id: string;
  fromCity: string;
  toCity: string;
  departureDate: string;
  departureTime: string;
  pricePerSeat: number;
  availableSeats: number;
  status: TripStatus;
  reservationsCount?: number;
};

type DriverTripCardProps = {
  trip: DriverTripCardTrip;
  href?: string;
  reservationsCount?: number;
};

export function DriverTripCard({
  trip,
  href,
  reservationsCount = trip.reservationsCount ?? 0,
}: DriverTripCardProps) {
  const content = (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-ivogo-black">
            {trip.fromCity} → {trip.toCity}
          </h3>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-slate-500">
            <CalendarDays className="size-4" aria-hidden="true" />
            {trip.departureDate} à {trip.departureTime}
          </p>
        </div>
        <Badge className="bg-green-50 text-ivogo-green hover:bg-green-50">
          {trip.status}
        </Badge>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <PricePill price={formatFCFA(trip.pricePerSeat)} />
        <SeatBadge availableSeats={trip.availableSeats} />
      </div>

      <p className="mt-3 text-sm text-slate-500">
        {reservationsCount} réservation{reservationsCount > 1 ? "s" : ""} reçue
        {reservationsCount > 1 ? "s" : ""}
      </p>
    </article>
  );

  return href ? (
    <Link href={href} className="block">
      {content}
    </Link>
  ) : (
    content
  );
}
