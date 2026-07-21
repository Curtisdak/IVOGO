import { ArrowRight, MessageSquareText, Route, Scale } from "lucide-react";
import Link from "next/link";

import { DisputeStatusBadge } from "@/features/disputes/components/dispute-status-badge";
import { analyzeCancellationResponses } from "@/features/disputes/lib/cancellation-confirmation";
import type { Dispute, DisputeType } from "@/features/disputes/types";
import { findTripById } from "@/features/trips/mock-trips";

const typeLabels: Record<DisputeType, string> = {
  DRIVER_CANCELLATION: "Annulation conducteur",
  NO_SHOW: "Absence au départ",
  PRICE_CHANGED: "Prix modifié",
  OTHER: "Autre litige",
};

export function DisputeCard({ dispute }: { dispute: Dispute }) {
  const trip = findTripById(dispute.tripId);
  const analysis = analyzeCancellationResponses(dispute.responses);
  const requiresManualReview =
    dispute.status === "UNDER_REVIEW" ||
    analysis.suggestedStatus === "UNDER_REVIEW";

  return (
    <Link
      href={`/disputes/driver-cancellation/${dispute.tripId}`}
      className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-ivogo-green">
          <Scale className="size-4 shrink-0" aria-hidden="true" />
          <span>{typeLabels[dispute.type]}</span>
        </div>
        <DisputeStatusBadge status={dispute.status} />
      </div>
      <div className="mt-4 flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
          <Route className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-ivogo-black">
            {trip ? `${trip.fromCity} → ${trip.toCity}` : `Trajet ${dispute.tripId}`}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {trip ? `${trip.departureDate} à ${trip.departureTime}` : dispute.tripId}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-sm">
        <span className="flex items-center gap-1.5 text-slate-500">
          <MessageSquareText className="size-4" aria-hidden="true" />
          {dispute.responses.length} réponse{dispute.responses.length > 1 ? "s" : ""}
        </span>
        <span className="flex items-center gap-2 font-semibold text-slate-600">
          {requiresManualReview ? "Examen manuel" : "Voir le dossier"}
          <ArrowRight className="size-4 text-ivogo-green" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
