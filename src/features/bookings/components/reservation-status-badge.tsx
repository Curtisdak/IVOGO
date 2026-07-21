import { CheckCircle2 } from "lucide-react";

import type { BookingStatus } from "@/features/bookings/types";

type ReservationStatusBadgeProps = {
  status: BookingStatus;
};

export function ReservationStatusBadge({ status }: ReservationStatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-ivogo-green">
      <CheckCircle2 className="size-4" aria-hidden="true" />
      {status === "CONFIRMED" ? "Réservation confirmée" : status}
    </span>
  );
}
