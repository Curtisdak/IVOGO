import {
  calculateReservationFeePerSeat,
  calculateReservationFeeTotal,
  calculateTripAmountPaidToDriver,
  formatFCFA,
} from "@/features/bookings/lib/fees";

type FeeBreakdownProps = {
  pricePerSeat: number;
  seats: number;
};

export function FeeBreakdown({
  pricePerSeat,
  seats,
}: FeeBreakdownProps) {
  const reservationFeePerSeat = calculateReservationFeePerSeat(pricePerSeat);
  const reservationFeeTotal = calculateReservationFeeTotal({
    pricePerSeat,
    seats,
  });
  const tripAmountToPayDriver = calculateTripAmountPaidToDriver({
    pricePerSeat,
    seats,
  });

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="space-y-3">
        <BreakdownRow
          label="Places selectionnees"
          value={`${seats}`}
        />
        <BreakdownRow
          label="Frais IvoGo par siege"
          value={formatFCFA(reservationFeePerSeat)}
        />
        <BreakdownRow
          label="Total frais de reservation IvoGo"
          value={formatFCFA(reservationFeeTotal)}
          strong
        />
        <BreakdownRow
          label="Prix du trajet a payer au conducteur"
          value={formatFCFA(tripAmountToPayDriver)}
        />
      </div>
    </section>
  );
}

function BreakdownRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm leading-5 text-slate-500">{label}</span>
      <span
        className={
          strong
            ? "text-right text-base font-semibold text-ivogo-orange"
            : "text-right text-sm font-semibold text-ivogo-black"
        }
      >
        {value}
      </span>
    </div>
  );
}
