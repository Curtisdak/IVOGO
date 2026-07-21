import type { BookingStatus } from "@/features/bookings/types";

type PassengerStatusBadgeProps = {
  status: BookingStatus;
};

const statusLabels: Record<BookingStatus, string> = {
  PENDING_PAYMENT: "Paiement en attente",
  CONFIRMED: "Confirmé",
  BOARDED: "Embarqué",
  COMPLETED: "Terminé",
  CANCELLED_BY_TRAVELER: "Annulé voyageur",
  CANCELLED_BY_DRIVER: "Annulé conducteur",
  UNDER_REVIEW: "En vérification",
};

export function PassengerStatusBadge({ status }: PassengerStatusBadgeProps) {
  const isPositive = status === "CONFIRMED" || status === "BOARDED" || status === "COMPLETED";

  return (
    <span
      className={
        isPositive
          ? "inline-flex rounded-lg bg-green-50 px-2.5 py-1 text-xs font-semibold text-ivogo-green"
          : "inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600"
      }
    >
      {statusLabels[status]}
    </span>
  );
}
