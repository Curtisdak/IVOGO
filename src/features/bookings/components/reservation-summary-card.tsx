import { Car, MapPin, UserRound } from "lucide-react";
import type { ComponentType } from "react";

import {
  calculateReservationFeeTotal,
  calculateTripAmountPaidToDriver,
  formatFCFA,
} from "@/features/bookings/lib/fees";
import type { MockTrip } from "@/features/trips/mock-trips";

type ReservationSummaryCardProps = {
  trip: MockTrip;
  seats: number;
};

export function ReservationSummaryCard({
  trip,
  seats,
}: ReservationSummaryCardProps) {
  const reservationFeeTotal = calculateReservationFeeTotal({
    pricePerSeat: trip.pricePerSeat,
    seats,
  });
  const tripAmountToPayDriver = calculateTripAmountPaidToDriver({
    pricePerSeat: trip.pricePerSeat,
    seats,
  });

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <p className="text-sm font-medium text-slate-500">Trajet</p>
        <h2 className="mt-1 text-xl font-semibold text-ivogo-black">
          {trip.fromCity} → {trip.toCity}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {trip.departureDate} à {trip.departureTime}
        </p>
      </div>

      <div className="mt-5 grid gap-3 border-t border-slate-100 pt-4">
        <SummaryLine
          Icon={UserRound}
          label="Conducteur"
          value={trip.driver.firstName}
        />
        <SummaryLine
          Icon={Car}
          label="Véhicule"
          value={`${trip.vehicle.brand} ${trip.vehicle.model}, ${trip.vehicle.color}`}
        />
        <SummaryLine
          Icon={MapPin}
          label="Départ"
          value={trip.departureArea}
        />
        <SummaryLine Icon={MapPin} label="Arrivée" value={trip.arrivalArea} />
      </div>

      <div className="mt-5 rounded-lg bg-slate-50 p-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">Places</span>
          <span className="font-semibold text-ivogo-black">{seats}</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm text-slate-500">Prix par siège</span>
          <span className="font-semibold text-ivogo-black">
            {formatFCFA(trip.pricePerSeat)}
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <PaymentSplit
          label="À payer maintenant à IvoGo"
          value={formatFCFA(reservationFeeTotal)}
          accent="orange"
        />
        <PaymentSplit
          label="À payer au conducteur le jour du départ"
          value={formatFCFA(tripAmountToPayDriver)}
          accent="black"
        />
      </div>
    </section>
  );
}

function SummaryLine({
  Icon,
  label,
  value,
}: {
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon className="size-4" aria-hidden={true} />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
        <p className="mt-1 text-sm font-medium text-ivogo-black">{value}</p>
      </div>
    </div>
  );
}

function PaymentSplit({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: "orange" | "black";
}) {
  return (
    <div
      className={
        accent === "orange"
          ? "rounded-lg bg-orange-50 p-3"
          : "rounded-lg bg-slate-100 p-3"
      }
    >
      <p className="text-sm text-slate-500">{label}</p>
      <p
        className={
          accent === "orange"
            ? "mt-1 text-xl font-semibold text-ivogo-orange"
            : "mt-1 text-xl font-semibold text-ivogo-black"
        }
      >
        {value}
      </p>
    </div>
  );
}
