import type { MockPassengerReservation } from "@/features/bookings/mock-passengers";

type BoardingProgressProps = {
  passengers: MockPassengerReservation[];
};

export function BoardingProgress({ passengers }: BoardingProgressProps) {
  const boardedCount = passengers.filter(
    (passenger) =>
      passenger.bookingStatus === "BOARDED" ||
      passenger.bookingStatus === "COMPLETED"
  ).length;
  const totalCount = passengers.length;
  const progress = totalCount > 0 ? Math.round((boardedCount / totalCount) * 100) : 0;

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ivogo-black">
            Embarquement
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {boardedCount} / {totalCount} passagers embarqués
          </p>
        </div>
        <span className="text-xl font-semibold text-ivogo-orange">
          {progress}%
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-ivogo-green"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  );
}
