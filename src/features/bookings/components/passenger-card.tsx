import Link from "next/link";
import { Star } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { PassengerStatusBadge } from "@/features/bookings/components/passenger-status-badge";
import type { MockPassengerReservation } from "@/features/bookings/mock-passengers";
import { formatFCFA } from "@/features/bookings/lib/fees";
import { cn } from "@/lib/utils";

type PassengerCardProps = {
  tripId: string;
  passenger: MockPassengerReservation;
};

export function PassengerCard({ tripId, passenger }: PassengerCardProps) {
  const boarded =
    passenger.bookingStatus === "BOARDED" ||
    passenger.bookingStatus === "COMPLETED";

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <Avatar className="size-12">
          <AvatarImage
            src={passenger.profileImageUrl}
            alt={passenger.firstName}
          />
          <AvatarFallback className="bg-ivogo-black text-white">
            {passenger.firstName.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-ivogo-black">
                {passenger.firstName}
              </p>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                <Star
                  className="size-4 fill-ivogo-orange text-ivogo-orange"
                  aria-hidden="true"
                />
                {passenger.rating.toFixed(1)} • {passenger.completedTrips} trajets
              </p>
            </div>
            <PassengerStatusBadge status={passenger.bookingStatus} />
          </div>
          <p className="mt-3 text-sm font-semibold text-ivogo-black">
            {passenger.seats} siège{passenger.seats > 1 ? "s" : ""} réservé
            {passenger.seats > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-2 rounded-lg bg-slate-50 p-3 text-sm">
        <AmountRow
          label="Frais IvoGo payés"
          value={formatFCFA(passenger.reservationFeePaid)}
        />
        <AmountRow
          label="À payer au conducteur"
          value={formatFCFA(passenger.tripAmountToPayDriver)}
        />
      </div>

      <div className="mt-4">
        {boarded ? (
          <div className="rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-ivogo-green">
            Embarqué
          </div>
        ) : (
          <Link
            href={`/driver/trips/${tripId}/scan?bookingId=${passenger.bookingId}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 w-full rounded-lg bg-ivogo-orange text-ivogo-black hover:bg-orange-400"
            )}
          >
            Scanner
          </Link>
        )}
      </div>
    </article>
  );
}

function AmountRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-ivogo-black">{value}</span>
    </div>
  );
}
