import { Users } from "lucide-react";

type SeatBadgeProps = {
  availableSeats: number;
  totalSeats?: number;
};

export function SeatBadge({ availableSeats, totalSeats }: SeatBadgeProps) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-ivogo-green">
      <Users className="size-4" aria-hidden="true" />
      {availableSeats} place{availableSeats > 1 ? "s" : ""}
      {totalSeats ? (
        <span className="text-xs font-medium text-slate-500">/ {totalSeats}</span>
      ) : null}
    </div>
  );
}
